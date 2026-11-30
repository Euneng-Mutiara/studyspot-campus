# SpotUIN starter project

## Cara menjalankan
1. Ekstrak folder `spotuin-starter` ke dalam folder proyek Git lokal.
2. Buka folder tersebut di VS Code.
3. Jalankan `index.html` dengan ekstensi Live Server (jika tersedia), atau buka file `index.html` di browser.
4. Koneksi internet diperlukan untuk memuat peta Leaflet/OpenStreetMap dan Google Fonts.

## Struktur
- `index.html`: halaman Home
- `map.html`: pencarian, filter, dan peta
- `detail.html`: detail tempat berdasarkan parameter URL
- `about.html`: informasi proyek dan tim
- `login.html`, `register.html`: simulasi UI login/register
- `css/style.css`: seluruh gaya tampilan
- `js/data.js`: sumber data tempat belajar
- `js/app.js`, `map.js`, `detail.js`, `auth.js`: logika JavaScript
- `images/`: letakkan foto hasil dokumentasi di sini

## Yang WAJIB dilengkapi kelompok
1. Ganti data contoh di `js/data.js` dengan nama tempat yang benar hasil observasi.
2. Isi `photo` dengan path foto, contoh: `images/perpustakaan.jpg`.
3. Isi `lat` dan `lng` dengan koordinat lokasi yang diambil saat survei. Jangan menebak.
4. Sesuaikan nama anggota kelompok pada `about.html`.
5. Ganti teks footer sesuai nama kelompok yang benar.

## Catatan login
Login/register pada starter ini hanya simulasi tampilan. Tidak ada akun/password yang disimpan. Tanpa backend/database, jangan menyebutnya autentikasi sungguhan.

## Peta
Peta memakai Leaflet dan tile OpenStreetMap. Attribution sudah dicantumkan. Titik marker muncul setelah koordinat valid dimasukkan ke `js/data.js`. Pastikan mengikuti kebijakan penggunaan tile OpenStreetMap.
