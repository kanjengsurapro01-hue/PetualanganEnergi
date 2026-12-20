/**
 * materi.js — Seluruh teks bahan ajar interaktif "Buku Saku Energi"
 * Guru dapat mengedit teks 6 bab, 13 kata baru, rangkuman, dan catatan guru di sini.
 * Aturan bahasa: seluruh singkatan disertai kepanjangannya dalam tanda kurung.
 */

const MATERI_ENERGI = {
  judul: 'Buku Saku Energi',
  subjudul: 'Ensiklopedia bergambar ceria tentang sumber, bentuk, dan perubahan energi!',

  warnaEnergi: {
    panas: { nama: 'Energi Panas', hex: '#EA580C', bg: '#FFEDD5', border: '#FB923C' },
    cahaya: { nama: 'Energi Cahaya', hex: '#D97706', bg: '#FEF3C7', border: '#FBBF24' },
    listrik: { nama: 'Energi Listrik', hex: '#2563EB', bg: '#DBEAFE', border: '#60A5FA' },
    bunyi: { nama: 'Energi Bunyi', hex: '#9333EA', bg: '#F3E8FF', border: '#C084FC' },
    gerak: { nama: 'Energi Gerak', hex: '#16A34A', bg: '#DCFCE7', border: '#4ADE80' },
    kimia: { nama: 'Energi Kimia', hex: '#DB2777', bg: '#FCE7F3', border: '#F472B6' },
    tersimpan: { nama: 'Energi Tersimpan', hex: '#0D9488', bg: '#CCFBF1', border: '#2DD4BF' }
  },

  tooltip: {
    'kekekalan energi': 'Energi tidak bisa dibuat dari tidak ada dan tidak bisa hilang begitu saja; hanya berpindah atau berubah bentuk.',
    'energi tersimpan': 'Energi yang tersimpan di dalam benda karena kedudukan atau keadaannya, siap berubah menjadi energi gerak.',
    'fotosintesis': 'Proses tumbuhan menggunakan cahaya matahari, air, dan udara untuk membuat makanan sendiri.',
    'panas terbuang': 'Sebagian energi yang berubah menjadi panas lalu menyebar ke udara sekitar sehingga sulit dipakai lagi.',
    'bahan bakar fosil': 'Sumber energi seperti minyak bumi, gas alam, dan batu bara yang terbentuk dari sisa makhluk hidup selama jutaan tahun.'
  },

  babList: [
    { id: 1, pendek: '1. Pengantar', judul: 'Apa Itu Energi & Sumbernya', ikon: '☀️' },
    { id: 2, pendek: '2. Bentuk', judul: 'Bentuk-Bentuk Energi', ikon: '⚡' },
    { id: 3, pendek: '3. Perubahan', judul: 'Perubahan Energi Sehari-hari', ikon: '🔄' },
    { id: 4, pendek: '4. Alam & RI', judul: 'Tubuh, Tumbuhan, Alam & Energi di Indonesia', ikon: '🇮🇩' },
    { id: 5, pendek: '5. Hemat', judul: 'Memakai Energi dengan Bijak', ikon: '🌱' },
    { id: 6, pendek: '6. Kamus', judul: 'Kamus Kata Baru & Rangkuman', ikon: '📖' }
  ],

  bab1: {
    pengantar: 'Hampir semua kegiatan kita setiap hari membutuhkan energi, mulai dari bermain, belajar, sampai menyalakan lampu di rumah!',
    tujuan: [
      'Mengenali berbagai sumber dan bentuk energi di sekitar kita.',
      'Menjelaskan perubahan energi pada benda sehari-hari.',
      'Memahami peran energi pada tubuh, tumbuhan, dan alam.',
      'Membiasakan cara memakai energi dengan bijak dan hemat.'
    ],
    apaItuEnergi: 'Energi adalah kemampuan untuk membuat sesuatu terjadi, seperti menggerakkan benda, menyalakan lampu, memanaskan air, atau menghasilkan bunyi. Kita tidak bisa melihat energi secara langsung, tetapi kita bisa melihat akibatnya.',
    kekekalan: {
      judul: 'Hukum Kekekalan Energi',
      isi: 'Menurut hukum kekekalan energi, energi tidak dapat diciptakan dari tidak ada dan tidak dapat hilang begitu saja. Energi hanya berpindah atau berubah bentuk. Contohnya, saat baterai senter habis, energi kimia berubah menjadi energi cahaya dan sedikit panas. Saat bensin habis di mobil, energi kimia berubah menjadi energi gerak, panas, dan bunyi.'
    },
    sumber: [
      { id: 'matahari', nama: 'Matahari', bentuk: ['cahaya', 'panas'], teks: 'Menerangi dan menghangatkan bumi, menjemur pakaian, membantu tumbuhan tumbuh, dan menyalakan panel surya.' },
      { id: 'makanan', nama: 'Makanan', bentuk: ['kimia'], teks: 'Memberi tenaga bagi tubuh kita untuk bergerak, belajar, bermain, dan bernapas.' },
      { id: 'baterai', nama: 'Baterai', bentuk: ['kimia'], teks: 'Menyalakan senter, jam dinding, dan mainan tanpa kabel colokan.' },
      { id: 'fosil', nama: 'Minyak bumi, gas alam, batu bara', bentuk: ['kimia'], teks: 'Termasuk bahan bakar fosil untuk menjalankan kendaraan, memasak, dan menghasilkan listrik.' },
      { id: 'kayu', nama: 'Kayu bakar', bentuk: ['kimia'], teks: 'Dibakar untuk memasak makanan dan menghangatkan badan.' },
      { id: 'angin', nama: 'Angin', bentuk: ['gerak'], teks: 'Memutar kincir angin, menerbangkan layang-layang, dan mendorong perahu layar.' },
      { id: 'air', nama: 'Air mengalir atau terjun', bentuk: ['gerak'], teks: 'Memutar kincir air dan turbin pada pembangkit listrik.' },
      { id: 'panasbumi', nama: 'Panas bumi', bentuk: ['panas'], teks: 'Uap panas dari dalam bumi dipakai untuk menghasilkan listrik.' }
    ],
    catatanListrik: 'Catatan penting: Listrik di rumah bukan sumber energi yang langsung tersedia di alam. Listrik dihasilkan di pembangkit listrik dari sumber lain seperti air, batu bara, angin, atau cahaya matahari.',
    diagram1: {
      judul: 'Matahari sebagai Sumber Energi Utama',
      petunjuk: 'Klik salah satu gambar cabang di sekitar matahari untuk melihat hubungannya!',
      cabang: [
        { id: 'tumbuhan', nama: 'Tumbuhan & Makanan', teks: 'Cahaya matahari membantu tumbuhan membuat makanan. Makanan itu lalu dimakan hewan dan manusia sebagai sumber tenaga.' },
        { id: 'angin', nama: 'Angin', teks: 'Matahari menghangatkan udara di bumi secara tidak merata. Perbedaan suhu ini membuat udara bergerak menjadi angin.' },
        { id: 'hujan', nama: 'Air Hujan & Sungai', teks: 'Panas matahari menguapkan air laut menjadi awan. Awan turun sebagai hujan yang mengisi sungai dan waduk.' },
        { id: 'fosil', nama: 'Minyak Bumi & Batu Bara', teks: 'Jutaan tahun lalu, tumbuhan dan makhluk hidup purba tumbuh berkat matahari, lalu berubah menjadi minyak bumi dan batu bara.' }
      ]
    }
  },

  bab2: {
    pengantar: 'Energi hadir dalam banyak bentuk yang seru! Klik setiap kartu warna-warni di bawah untuk membaliknya dan melihat contohnya.',
    bentuk: [
      { id: 'panas', nama: 'Energi Panas', arti: 'Berkaitan dengan suhu benda dan selalu berpindah dari tempat panas ke tempat lebih dingin.', contoh: 'Api kompor, setrika, matahari siang, air mendidih.' },
      { id: 'cahaya', nama: 'Energi Cahaya', arti: 'Membuat benda-benda di sekitar terlihat oleh mata. Cahaya merambat lurus dan dapat dipantulkan.', contoh: 'Lampu, senter, matahari, api lilin.' },
      { id: 'listrik', nama: 'Energi Listrik', arti: 'Aliran muatan listrik yang bergerak melalui kabel atau benda penghantar.', contoh: 'Kulkas, televisi, lampu rumah, pengisi daya (charger).' },
      { id: 'bunyi', nama: 'Energi Bunyi', arti: 'Berasal dari benda yang bergetar lalu merambat ke telinga kita melalui udara.', contoh: 'Radio, bel sekolah, petikan gitar, suara guru.' },
      { id: 'gerak', nama: 'Energi Gerak', arti: 'Dimiliki setiap benda yang sedang bergerak. Makin cepat dan makin berat, makin besar energinya.', contoh: 'Sepeda melaju, baling-baling berputar, angin, air mengalir.' },
      { id: 'kimia', nama: 'Energi Kimia', arti: 'Tersimpan di dalam suatu zat dan dilepaskan saat terbakar, digunakan, atau dicerna tubuh.', contoh: 'Baterai, makanan, bensin, gas, kayu bakar.' }
    ],
    infoEkstra: {
      judul: 'Energi yang Tersimpan (Energi Potensial)',
      isi: 'Selain enam bentuk tadi, ada juga energi tersimpan. Energi ini tersimpan karena kedudukan atau keadaan benda dan siap berubah menjadi gerak. Ingat bedanya: energi tersimpan siap dipakai nanti, sedangkan energi gerak sedang bekerja sekarang!',
      contoh: [
        { id: 'ketapel', judul: 'Karet ketapel ditarik', teks: 'Saat dilepas, energi tersimpan langsung menggerakkan batu.' },
        { id: 'bendungan', judul: 'Air di bendungan tinggi', teks: 'Saat mengalir ke bawah, air memutar turbin.' },
        { id: 'buah', judul: 'Buah di pohon tinggi', teks: 'Saat tangkainya lepas, buah jatuh menjadi energi gerak.' },
        { id: 'balon', judul: 'Udara tertahan di balon', teks: 'Saat ujung balon dilepas, udara mendorong balon melesat!' }
      ]
    }
  },

  bab3: {
    pengantar: 'Alat-alat di sekitar kita bekerja dengan cara mengubah energi awal menjadi energi akhir yang bermanfaat.',
    diagram3: {
      judul: 'Alur Energi Senter & Kipas Angin',
      petunjuk: 'Klik tombol di bawah untuk menyalakan senter dan memutar kipas angin!',
      jalur1: ['Baterai (Energi Kimia)', 'Kabel (Energi Listrik)', 'Lampu (Energi Cahaya + sedikit Panas)'],
      jalur2: ['Listrik di rumah', 'Motor kipas (Energi Listrik)', 'Baling-baling (Energi Gerak)']
    },
    alat: [
      { id: 'senter', nama: 'Senter', awal: 'kimia', akhir: 'cahaya', labelAwal: 'Kimia (baterai)', labelAkhir: 'Cahaya & sedikit panas', amati: 'Lampu senter menyala terang.' },
      { id: 'kipas', nama: 'Kipas angin', awal: 'listrik', akhir: 'gerak', labelAwal: 'Listrik', labelAkhir: 'Gerak', amati: 'Baling-baling berputar dan terasa angin.' },
      { id: 'setrika', nama: 'Setrika', awal: 'listrik', akhir: 'panas', labelAwal: 'Listrik', labelAkhir: 'Panas', amati: 'Alas setrika panas dan baju menjadi licin.' },
      { id: 'kompor', nama: 'Kompor gas', awal: 'kimia', akhir: 'panas', labelAwal: 'Kimia (gas)', labelAkhir: 'Panas & cahaya', amati: 'Api menyala dan air di panci jadi panas.' },
      { id: 'speaker', nama: 'Pengeras suara (speaker)', awal: 'listrik', akhir: 'bunyi', labelAwal: 'Listrik', labelAkhir: 'Bunyi', amati: 'Terdengar musik atau suara dari alat.' },
      { id: 'mikrofon', nama: 'Mikrofon', awal: 'bunyi', akhir: 'listrik', labelAwal: 'Bunyi', labelAkhir: 'Listrik', amati: 'Suara ditangkap untuk diperbesar atau direkam.' },
      { id: 'blender', nama: 'Blender', awal: 'listrik', akhir: 'gerak', labelAwal: 'Listrik', labelAkhir: 'Gerak & bunyi', amati: 'Pisau berputar cepat dan terdengar suara mesin.' },
      { id: 'panelsurya', nama: 'Panel surya', awal: 'cahaya', akhir: 'listrik', labelAwal: 'Cahaya matahari', labelAkhir: 'Listrik', amati: 'Alat menyala ketika terkena cahaya matahari.' },
      { id: 'mobilbensin', nama: 'Mobil bensin', awal: 'kimia', akhir: 'gerak', labelAwal: 'Kimia (bensin)', labelAkhir: 'Panas lalu gerak & bunyi', amati: 'Mobil melaju dan mesinnya terasa hangat.' },
      { id: 'ketapel', nama: 'Ketapel', awal: 'tersimpan', akhir: 'gerak', labelAwal: 'Tersimpan (karet ditarik)', labelAkhir: 'Gerak', amati: 'Batu melesat maju saat karet dilepas.' }
    ],
    diagram4: {
      judul: 'Perubahan Berantai: Bendungan sampai Lampu',
      petunjuk: 'Klik langkah 1 sampai 5 atau tekan tombol "Alirkan Energi!" untuk melihat perubahan berurutan.',
      langkah: [
        { nomor: 1, nama: 'Air di bendungan tinggi', energi: 'tersimpan', ket: 'Air yang ditahan tinggi menyimpan energi tersimpan.' },
        { nomor: 2, nama: 'Air jatuh memutar turbin', energi: 'gerak', ket: 'Aliran air mengubah energi tersimpan menjadi energi gerak.' },
        { nomor: 3, nama: 'Generator menghasilkan listrik', energi: 'listrik', ket: 'Putaran turbin menggerakkan generator menjadi energi listrik.' },
        { nomor: 4, nama: 'Kabel mengalirkan ke rumah', energi: 'listrik', ket: 'Energi listrik merambat melalui kabel tiang listrik menuju rumah.' },
        { nomor: 5, nama: 'Lampu di rumah menyala', energi: 'cahaya', ket: 'Lampu mengubah energi listrik menjadi cahaya dan sedikit panas.' }
      ]
    },
    infoEkstra: {
      judul: 'Mengapa Selalu Ada Panas yang Terbuang?',
      isi: 'Pernahkah kamu memegang lampu atau mesin kipas yang lama menyala? Terasa hangat, kan? Itu karena sebagian energi berubah menjadi panas terbuang yang menyebar ke udara sekitar. Energi tidak hilang, hanya menjadi panas yang sulit dipakai lagi. Jumlah energi awal selalu sama dengan jumlah seluruh energi akhir termasuk panas terbuang.'
    }
  },

  bab4: {
    pengantar: 'Bukan hanya mesin! Tubuh kita, tumbuhan hijau, cuaca di alam, dan pembangkit listrik di Indonesia juga memanfaatkan perubahan energi.',
    cerita: [
      { id: 'tubuh', judul: 'Tubuh Kita', teks: 'Makanan menyimpan energi kimia. Saat dicerna, energi itu membuat kita bergerak, berpikir, bernapas, detak jantung bekerja, dan tubuh tetap hangat saat berolahraga.' },
      { id: 'tumbuhan', judul: 'Tumbuhan (Fotosintesis)', teks: 'Daun menangkap cahaya matahari untuk proses fotosintesis. Energi cahaya diubah menjadi energi kimia yang tersimpan di dalam buah, umbi, dan biji.' },
      { id: 'alam', judul: 'Angin, Air & Petir', teks: 'Angin dan air memiliki energi gerak pemutar kincir dan turbin. Saat hujan lebat, petir mengubah energi listrik di awan menjadi cahaya (kilat), bunyi (guntur), dan panas dalam sekejap.' }
    ],
    diagram5: {
      judul: 'Udara yang Tertahan di Dalam Balon',
      teks: 'Udara yang ditiup ke dalam balon akan tertahan dan tertekan di dalamnya (energi tersimpan). Prinsip yang sama dipakai pada pompa ban, roket mainan, dan proyek mobil bertenaga balon kita tanpa baterai!'
    },
    diagram6: {
      judul: 'Rantai Energi: Matahari sampai Tubuhmu',
      petunjuk: 'Klik setiap gambar atau tekan tombol "Jalankan Rantai!" untuk melihat perpindahan energinya.',
      langkah: [
        { id: 'matahari', nama: 'Matahari', bentuk: 'cahaya' },
        { id: 'daun', nama: 'Daun Tumbuhan', bentuk: 'kimia' },
        { id: 'piring', nama: 'Makanan di Piring', bentuk: 'kimia' },
        { id: 'lari', nama: 'Anak Berlari', bentuk: 'gerak' }
      ]
    },
    infoEkstra: {
      judul: 'Energi di Indonesia',
      penutupIlmiah: 'Pada PLTP (Pembangkit Listrik Tenaga Panas Bumi), PLTB (Pembangkit Listrik Tenaga Bayu/Angin), dan PLTA (Pembangkit Listrik Tenaga Air), sumber energi alam diubah dulu menjadi energi gerak untuk memutar turbin, lalu menjadi listrik. Khusus pada PLTS (Pembangkit Listrik Tenaga Surya), panel surya mengubah cahaya matahari langsung menjadi listrik.',
      lokasi: [
        {
          id: 'pltp',
          x: 24,
          y: 66,
          ikon: '🌋',
          nama: 'PLTP (Pembangkit Listrik Tenaga Panas Bumi) Kamojang',
          daerah: 'Garut, Jawa Barat',
          teks: 'Uap panas dari dalam bumi naik ke permukaan dan memutar turbin untuk menghasilkan energi listrik.'
        },
        {
          id: 'plts',
          x: 21,
          y: 59,
          ikon: '☀️',
          nama: 'PLTS (Pembangkit Listrik Tenaga Surya) Terapung Waduk Cirata',
          daerah: 'Jawa Barat',
          teks: 'Cahaya matahari yang berlimpah sepanjang tahun langsung diubah oleh panel surya menjadi energi listrik.'
        },
        {
          id: 'pltb',
          x: 56,
          y: 52,
          ikon: '💨',
          nama: 'PLTB (Pembangkit Listrik Tenaga Bayu/Angin) Sidrap',
          daerah: 'Sulawesi Selatan',
          teks: 'Baling-baling raksasa diputar oleh tiupan angin, lalu generator mengubah energi gerak itu menjadi energi listrik.'
        },
        {
          id: 'plta',
          x: 29,
          y: 62,
          ikon: '💧',
          nama: 'PLTA (Pembangkit Listrik Tenaga Air) Waduk Jatiluhur & Saguling',
          daerah: 'Jawa Barat',
          teks: 'Aliran air waduk — serta pembangkit mikrohidro di sungai kecil desa pegunungan — memutar turbin untuk menghasilkan energi listrik.'
        }
      ]
    }
  },

  bab5: {
    pengantar: 'Sumber energi di bumi ada yang selalu tersedia kembali, dan ada juga yang bisa habis jika kita pakai terus-menerus.',
    terbarukan: {
      judul: 'Sumber Energi Terbarukan',
      contoh: 'Matahari, angin, air mengalir, panas bumi.',
      kelebihan: 'Tersedia kembali secara alami sehingga tidak cepat habis dan ramah lingkungan (tidak banyak asap).',
      kekurangan: 'Bergantung pada cuaca atau tempat tertentu, serta biaya pemasangan awal cukup mahal.'
    },
    takTerbarukan: {
      judul: 'Sumber Energi Tak Terbarukan',
      contoh: 'Minyak bumi, gas alam, batu bara (bahan bakar fosil).',
      kelebihan: 'Mudah dipakai dan menghasilkan energi yang sangat besar.',
      kekurangan: 'Terbentuk selama jutaan tahun sehingga bisa habis, serta asapnya mencemari udara dan ikut menyebabkan pemanasan bumi.'
    },
    aksiHemat: [
      { id: 'lampu', teks: 'Matikan lampu, kipas angin, dan televisi saat tidak dipakai.' },
      { id: 'charger', teks: 'Cabut pengisi daya (charger) setelah baterai penuh, karena yang tetap tertancap masih memakai sedikit energi.' },
      { id: 'jendela', teks: 'Buka jendela di siang hari supaya ruangan terang dan sejuk tanpa lampu dan kipas.' },
      { id: 'sepeda', teks: 'Berjalan kaki atau bersepeda untuk jarak dekat agar bahan bakar kendaraan tidak terpakai.' },
      { id: 'air', teks: 'Pakai air panas dan alat listrik seperlunya, dan pilih alat yang hemat energi.' }
    ],
    pesanHematSelesai: 'Hebat! Satu orang berhemat mungkin terlihat kecil, tetapi jika dilakukan banyak orang setiap hari, energi yang dihemat menjadi sangat besar!'
  },

  bab6: {
    pengantar: 'Temukan arti kata-kata baru yang kamu baca dan ingat kembali 6 poin utama sebelum mengerjakan kuis di Layar 5!',
    kamus: [
      { kata: 'Energi', ikon: '⚡', warna: '#2563EB', arti: 'Kemampuan untuk membuat sesuatu terjadi, seperti bergerak, menyala, memanas, atau berbunyi.' },
      { kata: 'Sumber energi', ikon: '☀️', warna: '#D97706', arti: 'Asal atau penghasil energi di sekitar kita, seperti matahari, makanan, baterai, angin, dan air.' },
      { kata: 'Perubahan bentuk energi', ikon: '🔄', warna: '#7C3AED', arti: 'Peristiwa berubahnya energi dari satu bentuk ke bentuk lain, misalnya listrik menjadi gerak.' },
      { kata: 'Energi tersimpan', ikon: '🎈', warna: '#0D9488', arti: 'Energi yang tersimpan karena kedudukan atau keadaan benda dan siap berubah menjadi energi gerak.' },
      { kata: 'Kekekalan energi', ikon: '♾️', warna: '#DB2777', arti: 'Energi tidak dapat diciptakan dari tidak ada dan tidak hilang begitu saja; hanya berpindah atau berubah bentuk.' },
      { kata: 'Rantai perubahan energi', ikon: '⛓️', warna: '#16A34A', arti: 'Urutan perubahan bentuk energi secara berantai dari satu sumber hingga ke pemakaian akhir.' },
      { kata: 'Panas terbuang', ikon: '🌡️', warna: '#EA580C', arti: 'Sebagian energi yang berubah menjadi panas lalu menyebar ke udara sekitar sehingga sulit dipakai lagi.' },
      { kata: 'Fotosintesis', ikon: '🌿', warna: '#16A34A', arti: 'Proses tumbuhan menggunakan cahaya matahari, air, dan udara untuk membuat makanan sendiri.' },
      { kata: 'Bahan bakar fosil', ikon: '🛢️', warna: '#475569', arti: 'Minyak bumi, gas alam, dan batu bara yang terbentuk dari sisa makhluk hidup selama jutaan tahun.' },
      { kata: 'Energi terbarukan', ikon: '♻️', warna: '#16A34A', arti: 'Sumber energi yang tersedia kembali secara alami sehingga tidak cepat habis.' },
      { kata: 'Energi tak terbarukan', ikon: '⏳', warna: '#EA580C', arti: 'Sumber energi yang butuh jutaan tahun untuk terbentuk sehingga bisa habis.' },
      { kata: 'Panas bumi', ikon: '🌋', warna: '#DC2626', arti: 'Energi panas yang berasal dari uap panas di dalam perut bumi.' },
      { kata: 'Hemat energi', ikon: '💡', warna: '#2563EB', arti: 'Kebiasaan memakai energi seperlunya agar sumber energi awet dan bumi tetap bersih.' }
    ],
    rangkuman: [
      { ikon: '⚡', warna: '#2563EB', teks: 'Energi membuat benda bergerak, menyala, panas, atau berbunyi.' },
      { ikon: '♾️', warna: '#DB2777', teks: 'Energi tidak hilang, melainkan berpindah atau berubah bentuk.' },
      { ikon: '☀️', warna: '#D97706', teks: 'Matahari adalah sumber energi utama bagi kehidupan di bumi.' },
      { ikon: '🔄', warna: '#7C3AED', teks: 'Alat sehari-hari bekerja dengan mengubah energi awal menjadi energi akhir.' },
      { ikon: '🎈', warna: '#0D9488', teks: 'Udara tertahan di dalam balon menyimpan energi yang mendorong mobil balon bergerak.' },
      { ikon: '🌱', warna: '#16A34A', teks: 'Berhemat energi setiap hari menjaga bumi tetap bersih dan sumber energi tetap awet.' }
    ]
  },

  catatanGuru: {
    judul: 'Catatan untuk Guru',
    subjudul: 'Halaman ini hanya muncul pada Mode Guru untuk membantu perencanaan pembelajaran.',
    pemetaanAtp: [
      { bab: 'Bab 1 & Bab 2', atp: 'ATP (Alur Tujuan Pembelajaran) 1', fokus: 'Mengenali sumber energi dan bentuk-bentuk energi di sekitar kita.' },
      { bab: 'Bab 3 & Bab 4', atp: 'ATP (Alur Tujuan Pembelajaran) 2', fokus: 'Menjelaskan perubahan bentuk energi pada alat sehari-hari seperti senter dan kipas angin.' },
      { bab: 'Energi Tersimpan (Balon) & Rantai Energi', atp: 'ATP (Alur Tujuan Pembelajaran) 3', fokus: 'Menciptakan mobil bertenaga balon dan menjelaskan alur perubahan energinya.' }
    ],
    poinValidasi: [
      'Kekekalan energi merupakan konsep inti yang perlu ditekankan melalui contoh konkret seperti baterai senter habis dan mobil bensin.',
      'Bagian berlabel "Info Ekstra" (energi tersimpan, bahan bakar fosil, panas bumi, dan peta pembangkit listrik di Indonesia) bersifat pengayaan dan boleh dilewati sesuai alokasi waktu kelas.',
      'Penilaian pembelajaran dilakukan melalui asesmen diagnostik awal, LKPD (Lembar Kerja Peserta Didik) saat proyek merakit mobil balon, serta kuis 10 soal HOTS di Layar 5.',
      'Mohon guru mencocokkan contoh pembangkit listrik di Indonesia dengan buku IPAS (Ilmu Pengetahuan Alam dan Sosial) Kelas IV Fase B yang digunakan di sekolah.',
      'Konfirmasi kembali penggunaan istilah "energi tersimpan (udara yang tertahan)" kepada dosen pembimbing agar selaras dengan perangkat pembelajaran.'
    ]
  }
};
