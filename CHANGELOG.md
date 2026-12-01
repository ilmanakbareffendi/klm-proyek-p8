# Catatan Perubahan

Semua perubahan penting pada project ini dicatat di sini. Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [Belum dirilis]

### Ditambahkan (1 Desember 2026, sore)
- Ikon situs di `assets/icons/`: favicon (SVG dan PNG 32 px), ikon layar utama iPhone (`apple-touch-icon.png`), ikon Android 192 dan 512 px. Desainnya logo bintang kuning yang sama dengan logo di header.
- `manifest.webmanifest` agar situs bisa ditambahkan ke layar utama HP dengan nama "Proyek AP17" dan ikon sendiri.
- Gambar pratinjau tautan (`og-image.jpg`, 1200 x 630 px) dan tag Open Graph di semua halaman, sehingga tautan yang dibagikan di WhatsApp atau media sosial menampilkan gambar.

### Diubah (1 Desember 2026)
- Batas pengumpulan dipisah per kelas: Kelas Pagi Kamis, 3 Desember 2026 dan Kelas Malam Rabu, 2 Desember 2026, keduanya pukul 23.59 WIB. Setiap kelas punya kartu hitung mundur sendiri (Pagi kuning dengan ikon matahari, Malam ungu dengan ikon bulan) di gerbang, Beranda, Instruksi, dan Kelompok.
- Halaman Kelompok: tab kelas menyebut batas waktunya, kartu kelas lain diredupkan, dan setiap kelompok punya tombol "Salin tautan folder".
- Pengumpulan kini dua tahap: unggah ke Google Drive, lalu setiap anggota mengirim tautan folder kelompok di SPADA (aktivitas "#AP17 Post Test: Cross Media Adaptation Campaign" di bagian TP8). Langkah dan tampilan tiruan SPADA ditambahkan di halaman Instruksi; Beranda dan halaman level ikut diperbarui.
- Kartu kelas yang batasnya sudah lewat otomatis bertuliskan "Pengumpulan sudah ditutup".

### Diperbaiki
- Halaman sesekali tampak sedikit membesar dan mengecil. Penyebabnya, partikel dan animasi angka hitung mundur memaksa judul dan paragraf berpindah lapisan grafis berulang kali, sehingga cara huruf digambar ikut berubah. Lapisan partikel kini berada di atas isi, animasi angka hanya memakai opacity, dan animasi masuk tidak lagi menahan lapisan setelah selesai.

### Ditambahkan
- Sumber yang mudah dibaca: `assets/js/app.js` dan `assets/css/app.css`. File ringkas `assets/app.js` dan `assets/app.css` dirakit dengan `./build.sh`.

### Ditambahkan
- `CLAUDE.md` dan `AGENTS.md` berisi aturan struktur dan keamanan untuk alat AI.
- `.gitignore`, `.editorconfig`, dan catatan perubahan ini.
- README diperluas: cara menjalankan lokal, struktur, layanan pihak ketiga, dan keamanan data.
