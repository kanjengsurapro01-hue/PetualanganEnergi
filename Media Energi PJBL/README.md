# Petualangan Energi 🚀⚡

Media pembelajaran interaktif berbasis web untuk **IPAS Sekolah Dasar** bertema **perubahan energi** dan proyek merakit **mobil bertenaga balon**. Dibangun dengan HTML5, CSS3, dan Vanilla JavaScript (ringan, responsif, tanpa proses build) sehingga siap langsung dipublikasikan ke **GitHub Pages**.

---

## 📁 Struktur Proyek

```text
petualangan-energi/
├── index.html          # Kerangka utama (halaman pilih mode, 5 layar, header/footer, modal video, panel & QR guru)
├── css/
│   └── style.css       # Desain responsif (LCD/Desktop, Tablet, HP), tombol 3D, animasi gerak
├── js/
│   ├── konten.js       # Seluruh teks, pertanyaan, kunci jawaban, umpan balik, & langkah rakit
│   ├── svg.js          # Ilustrasi SVG kustom bergaya kartun lucu & siap dianimasikan
│   └── app.js          # State terpusat, navigasi, interaksi, timer, simulasi, kuis, suara sintetis, QR Code
├── video/
│   └── .gitkeep        # Tempat opsional menaruh file video/uji-coba.mp4
└── README.md           # Panduan penggunaan guru & publikasi GitHub Pages
```

---

## 👩‍🏫 Panduan Penggunaan Guru

1. Buka aplikasi di browser laptop/komputer yang terhubung ke LCD proyektor.
2. Pilih **Mode Guru** (atau buka tautan dengan tambahan `?mode=guru`).
3. Gunakan **Panel Mode Guru** (klik tombol ikon gir **⚙️** di pojok kanan atas atau tekan tombol **`G`**) untuk:
   - Lompat langsung ke **Layar 1–5**.
   - **Atur Ulang Layar Ini** jika ingin mengulang percobaan di depan kelas.
   - Mengaktifkan **Buka Kunci Tombol Lanjut** bila waktu di kelas terbatas.
   - Membuka pop-up **Bagikan ke Siswa (QR)** agar murid bisa memindai **QR Code** dari LCD dan langsung masuk ke **Mode Siswa** (`?mode=siswa`), atau klik **Salin Tautan**.
4. **Pintasan papan ketik (Mode Guru):**
   - `←` / `→`: Pindah ke layar sebelumnya / berikutnya.
   - `F`: Aktifkan / keluar dari mode layar penuh (*fullscreen*).
   - `G`: Buka / tutup Panel Mode Guru.
5. **Mode Siswa (`?mode=siswa`):**
   - Murid dapat mengisi Nama / Nama Kelompok (opsional) dan memilih avatar lucu (`🚀`, `⚡`, `🎈`, `⚙️`).
   - Panel Mode Guru dan pintasan curang otomatis disembunyikan.
   - Di **Layar 3**, tiap murid/kelompok dapat memilih **Mode Standar** atau **Mode Bergambar** secara mandiri.
   - Di akhir **Layar 5**, muncul **Kartu "Engineer Cilik"** berisi nama/avatar, bintang, skor kuis (`X / 3`), dan perasaan hari ini.

---

## ✏️ Cara Mengedit Teks, Pertanyaan & Langkah Rakit

Seluruh konten teks disimpan di file **`js/konten.js`** dalam objek `KONTEN`. Guru dapat membuka file tersebut dengan Notepad / VS Code / editor teks GitHub, lalu mengubah:
- `KONTEN.layar1`: label kartu energi, feedback benar/salah, petunjuk, dan banner selesai.
- `KONTEN.layar2`: cerita Adik, pertanyaan & pilihan Panel 1–2, serta daftar bahan kotak misteri.
- `KONTEN.layar3`: durasi timer (`durasiTimerDetik: 240` = 4 menit), peringatan terakhir (`peringatanDetik: 30`), serta teks **Mode Standar** dan **Mode Bergambar** untuk langkah 1–5.
- `KONTEN.layar4`: label tahap, kotak alur energi, persentase simulasi (`40%`, `65%`, `90%`), dan caption simulasi.
- `KONTEN.layar5`: soal kuis, kunci jawaban, umpan balik, dan pilihan refleksi perasaan.

> **Catatan:** Pastikan tanda kutip (`'`) dan koma (`,`) tetap lengkap agar aplikasi tetap berjalan lancar.

---

## 🎬 Cara Menambahkan Video Contoh Uji Coba (Opsional)

1. Siapkan file video berformat MP4 pendek (disarankan ukuran kecil agar cepat dibuka di HP murid).
2. Ubah nama file menjadi **`uji-coba.mp4`**.
3. Letakkan di dalam folder **`video/`** sehingga path-nya menjadi `./video/uji-coba.mp4`.
4. Jika file video belum ditambahkan, tombol **"Lihat contoh uji coba"** di Layar 3 akan tetap aman dan menampilkan ilustrasi ramah beserta pesan: *"Video belum tersedia. Ayo langsung uji mobil rakitanmu!"*.

---

## 🌐 Langkah Singkat Publish ke GitHub Pages

1. Buat repositori baru di GitHub (misalnya `petualangan-energi`).
2. Unggah (*upload*) seluruh isi proyek ini (`index.html`, folder `css/`, `js/`, `video/`, dan `README.md`) ke branch **`main`**.
3. Buka tab **Settings** → menu **Pages** di sebelah kiri.
4. Pada bagian **Build and deployment**:
   - **Source**: pilih `Deploy from a branch`.
   - **Branch**: pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1–2 menit, lalu buka tautan yang muncul:
   - Halaman utama: `https://username.github.io/petualangan-energi/`
   - Tautan langsung Mode Guru: `https://username.github.io/petualangan-energi/?mode=guru`
   - Tautan langsung Mode Siswa: `https://username.github.io/petualangan-energi/?mode=siswa`
