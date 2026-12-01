# CLAUDE.md

## Tentang project
Proyek AP17 Komunikasi Lintas Media: situs instruksi dan bahan tema untuk Proyek AP17 mata kuliah Komunikasi Lintas Media (DKV 6250), Universitas Prima Indonesia.
Pemilik: Career and Alumni Relations Unit, Pusat Pengembangan Karir dan Kewirausahaan (CEDC) UNPRI.
Acuan: Standar Pengembangan Web CEDC UNPRI v1.0.

## Struktur saat ini
- `index.html`: beranda.
- `instruksi/`, `kelompok/`, `tema-a/` sampai `tema-e/`: satu folder per halaman.
- `assets/js/app.js` dan `assets/css/app.css`: sumber kode bersama yang mudah dibaca. Ubah file ini, bukan hasil ringkasnya.
- `assets/app.js` dan `assets/app.css`: hasil ringkas yang dimuat halaman. Rakit ulang dengan `./build.sh` setelah mengubah sumber, lalu naikkan angka `?v=` di semua halaman.
- `assets/fonts/`, `assets/ic/`, `assets/logo/`: aset.
- `pdf/`, `qr/`, `video/`: bahan tema.

## Struktur target (Standar Pengembangan Web CEDC UNPRI v1.0)

```
index.html, pages/          hanya markup
assets/css/                 base.css, components.css, pages/
assets/js/main.js           titik masuk
assets/js/config.js         semua konfigurasi (URL, kunci publik)
assets/js/services/         akses Supabase dan API
assets/js/features/         satu folder per fitur
assets/js/utils/            fungsi umum (format, escape)
assets/data/                data statis .json
assets/vendor/              salinan pustaka luar versi tetap
tests/  docs/
```

## Catatan khusus
- Jangan menyunting `assets/app.js` atau `assets/app.css` langsung; sunting sumbernya lalu jalankan `./build.sh`.
- Batas pengumpulan per kelas ada di atribut `data-deadline` kartu `.dlc` (Pagi dan Malam). Jangan memberi animasi `transform` pada angka hitung mundur atau elemen di belakang teks: itu membuat teks berpindah lapisan dan tampak bergetar.
- Logo CEDC tidak boleh diubah warna atau bentuknya.

## Aturan wajib

1. Sebelum menulis fungsi baru, cari dulu fungsi serupa (grep). Pakai ulang, jangan salin.
2. Satu file satu tugas. Target di bawah 300 baris. File di atas 500 baris wajib dipecah sebelum menambah fitur baru; usulkan dulu kepada pemilik.
3. File baru tidak memuat CSS atau JavaScript di dalam HTML, dan tidak memakai `style=""` atau `onclick=""`. Selector JavaScript memakai atribut `data-*`.
4. Teks dari pengguna, file, atau database ditampilkan lewat `textContent`, atau lewat `esc()` bila harus disusun sebagai HTML. `esc()` wajib mengamankan `& < > " '`.
5. Jangan pernah menulis secret key atau service_role key. Kunci publik Supabase saja yang boleh ada di kode.
6. Setiap tabel Supabase wajib RLS. Pengecekan hak admin, PIN, dan aturan permainan dilakukan di fungsi database, bukan di JavaScript.
7. Pustaka luar: versi dikunci dan memakai atribut `integrity` plus `crossorigin="anonymous"`, atau disalin ke `assets/vendor/`.
8. Logika hitung ditulis sebagai fungsi murni dan diuji di `tests/` dengan `node --test`.
9. Kerja di branch `fitur/...` atau `perbaikan/...`, bukan langsung di `main`, karena `main` langsung tayang di GitHub Pages. Catat setiap perubahan di `CHANGELOG.md`.
10. Jangan menghapus atau menulis ulang riwayat Git.

## Gaya tulisan

Teks antarmuka dan dokumentasi memakai bahasa Indonesia. Jangan memakai tanda pisah panjang atau en dash dalam kalimat. Tulis jenjang sebagai Sarjana, Magister, Doktoral, bukan singkatan S1, S2, S3.

## Perintah

- Jalankan lokal: `python3 -m http.server 8000`, lalu buka `http://localhost:8000`
- Pengujian (bila ada): `node --test` (menjalankan semua file `tests/*.test.js`)
