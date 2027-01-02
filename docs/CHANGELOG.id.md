# Catatan Perubahan

[English](CHANGELOG.en.md) · **Bahasa Indonesia**

Riwayat perubahan per commit beserta daftar berkas yang berubah di repositori ini (terbaru di atas).

Keterangan status: `A` Ditambahkan · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2027-01-02: Abaikan cache Wrangler](#2027-01-02-abaikan-cache-wrangler)
- [`547e0e5` (2027-01-02): Asisten hanya memakai Gemini](#547e0e5-2027-01-02-asisten-hanya-memakai-gemini)
- [`f226d88` (2027-01-02): Sembunyikan scrollbar abu-abu](#f226d88-2027-01-02-sembunyikan-scrollbar-abu-abu)
- [`4b5e481` (2026-12-29): Samakan waktu build dashboard dengan datanya dan perketat proxy asisten](#4b5e481-2026-12-29-samakan-waktu-build-dashboard-dengan-datanya-dan-perketat-proxy-asisten)
- [`6779129` (2026-12-21): Atur URL Cloudflare Worker untuk asisten](#6779129-2026-12-21-atur-url-cloudflare-worker-untuk-asisten)
- [`d595943` (2026-12-21): Menambahkan Asisten Spasial hybrid dan Cloudflare Worker proxy](#d595943-2026-12-21-menambahkan-asisten-spasial-hybrid-dan-cloudflare-worker-proxy)
- [`4ce0cbc` (2026-12-18): Gambar panel analisis spasial sesuai kebutuhan](#4ce0cbc-2026-12-18-gambar-panel-analisis-spasial-sesuai-kebutuhan)
- [`c959d9e` (2026-12-16): Merapikan lokasi berkas](#c959d9e-2026-12-16-merapikan-lokasi-berkas)
- [`c84ae0d` (2026-12-14): Menambahkan Lisensi MIT](#c84ae0d-2026-12-14-menambahkan-lisensi-mit)
- [`4953ebc` (2026-12-12): Menjelaskan kelompok uji LISA per matriks bobot](#4953ebc-2026-12-12-menjelaskan-kelompok-uji-lisa-per-matriks-bobot)
- [`bb99c58` · 2026-12-08 — Menambahkan kursor grid queen](#bb99c58-2026-12-08-menambahkan-kursor-grid-queen)
- [`425dd55` · 2026-12-07 — Menyeragamkan pil pengalih EN dan ID serta memperluas catatan perubahan](#425dd55-2026-12-07-menyeragamkan-pil-pengalih-en-dan-id-serta-memperluas-catatan-perubahan)
- [`584d4c5` · 2026-12-06 — Mengganti catatan perubahan docs dengan riwayat per commit dan daftar berkas](#584d4c5-2026-12-06-mengganti-catatan-perubahan-docs-dengan-riwayat-per-commit-dan-daftar-berkas)
- [`5a856ed` · 2026-12-04 — Menambahkan tampilan regret dengan pengalih Moran dan Geary pada heatmap simulasi](#5a856ed-2026-12-04-menambahkan-tampilan-regret-dengan-pengalih-moran-dan-geary-pada-heatmap-simulasi)
- [`92e8de0` · 2026-12-04 — Menambahkan pilihan kolom simulasi Moran's I atau Geary's C pada tabel matriks](#92e8de0-2026-12-04-menambahkan-pilihan-kolom-simulasi-morans-i-atau-gearys-c-pada-tabel-matriks)
- [`808bbb5` · 2026-12-04 — Menambahkan CSV kamus data dwibahasa dan menautkannya dari README serta dashboard](#808bbb5-2026-12-04-menambahkan-csv-kamus-data-dwibahasa-dan-menautkannya-dari-readme-serta-dashboard)
- [`853b21d` · 2026-12-04 — Menampilkan tautan slide berwarna hitam dan mencantumkan alamat dashboard serta repositori](#853b21d-2026-12-04-menampilkan-tautan-slide-berwarna-hitam-dan-mencantumkan-alamat-dashboard-serta-repositori)
- [`46be463` · 2026-12-04 — Memindahkan pengalih bahasa ke bilah tab lengket, menambah animasi muncul, dan memperluas slide](#46be463-2026-12-04-memindahkan-pengalih-bahasa-ke-bilah-tab-lengket-menambah-animasi-muncul-dan-memperluas-slide)
- [`628b41e` · 2026-12-04 — Menyeragamkan istilah teknis bahasa Inggris di teks Indonesia dan menambah dokumen serta slide dwibahasa](#628b41e-2026-12-04-menyeragamkan-istilah-teknis-bahasa-inggris-di-teks-indonesia-dan-menambah-dokumen-serta-slide-dwibahasa)
- [`253dadf` · 2026-12-04 — Menyeragamkan istilah simulasi bahasa Inggris pada dashboard Indonesia](#253dadf-2026-12-04-menyeragamkan-istilah-simulasi-bahasa-inggris-pada-dashboard-indonesia)
- [`d2cc4c5` · 2026-12-04 — Menambahkan tabel konteks lokasi cluster High-High, rincian lisensi data, dan pernyataan penggunaan AI](#d2cc4c5-2026-12-04-menambahkan-tabel-konteks-lokasi-cluster-high-high-rincian-lisensi-data-dan-pernyataan-penggunaan-ai)
- [`ecbcfd0` · 2026-12-02 — Membatasi seluruh analisis, keluaran, laporan, dashboard, dan dokumentasi khusus pada CRIME](#ecbcfd0-2026-12-02-membatasi-seluruh-analisis-keluaran-laporan-dashboard-dan-dokumentasi-khusus-pada-crime)
- [`2d1e908` · 2026-11-30 — Membersihkan kode CSS, JS, dan R tak terpakai, menerjemahkan komentar internal, dan menyelaraskan aset](#2d1e908-2026-11-30-membersihkan-kode-css-js-dan-r-tak-terpakai-menerjemahkan-komentar-internal-dan-menyelaraskan-aset)
- [`750b864` · 2026-11-26 — Memperluas panduan tab dashboard dan menambahkan petunjuk server lokal di README](#750b864-2026-11-26-memperluas-panduan-tab-dashboard-dan-menambahkan-petunjuk-server-lokal-di-readme)
- [`70b57eb` · 2026-11-21 — Memperbaiki event klik ganda pada tombol matriks rekomendasi dan penyesuaian animasi pada pengujian](#70b57eb-2026-11-21-memperbaiki-event-klik-ganda-pada-tombol-matriks-rekomendasi-dan-penyesuaian-animasi-pada-pengujian)
- [`60e5c78` · 2026-11-21 — Mendesain ulang dashboard dan laporan dengan ilustrasi sampul serta tema arsip statistik](#60e5c78-2026-11-21-mendesain-ulang-dashboard-dan-laporan-dengan-ilustrasi-sampul-serta-tema-arsip-statistik)
- [`4dd6488` · 2026-11-21 — Memperbarui tautan dan deskripsi pada README dwibahasa](#4dd6488-2026-11-21-memperbarui-tautan-dan-deskripsi-pada-readme-dwibahasa)
- [`b41d14b` · 2026-11-18 — Unggahan awal kritik sensitivitas matriks bobot spasial Columbus, laporan, simulasi, dan dashboard](#b41d14b-2026-11-18-unggahan-awal-kritik-sensitivitas-matriks-bobot-spasial-columbus-laporan-simulasi-dan-dashboard)

---

## 2027-01-02: Abaikan cache Wrangler

`.wrangler/` kini diabaikan Git. Folder itu dibuat `wrangler deploy` di `worker/` dan berisi data akun Cloudflare, jadi tidak boleh ikut ter-commit. Folder ini belum pernah ada di riwayat repositori.

### Berkas berubah (3)

- `M` `.gitignore` — mengabaikan `.wrangler/`
- `M` `docs/CHANGELOG.en.md` — entri ini dalam bahasa Inggris, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya

## `547e0e5` (2027-01-02): Asisten hanya memakai Gemini

Layanan AI cadangan dihapus karena tidak dipakai. Asisten sekarang hanya memakai Google Gemini, dan tetap menjawab dari data situs kalau Gemini tidak tersambung.

### Ringkasan perubahan

- **Worker (`worker/worker.js`, `worker/wrangler.toml`):** kode dan pengaturan layanan cadangan dihapus. Model Gemini cadangan yang lama diganti `gemini-3.8-flash`. Worker perlu di-deploy ulang supaya ini berlaku.
- **Tampilan (`assets/js/bot.js`):** keterangan di bawah jawaban hanya menyebut Gemini.

### Berkas berubah (5)

- `M` `assets/js/bot.js` — menyebut Gemini sebagai sumber jawaban
- `M` `docs/CHANGELOG.en.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `worker/worker.js` — hanya bertanya ke Gemini
- `M` `worker/wrangler.toml` — pengaturan layanan yang dihapus sudah tidak ada

---

## `f226d88` (2027-01-02): Sembunyikan scrollbar abu-abu

Scrollbar abu-abu di tepi kanan halaman sudah tidak tampil. Halaman tetap bisa digulir dengan roda mouse, sentuhan, dan keyboard.

### Ringkasan perubahan

- **Halaman dan panel (`dashboard_html/template.html`):** scrollbar halaman dan semua panel yang bergulir naik turun disembunyikan.
- **Tabel lebar (`dashboard_html/template.html`):** bagian yang bergulir ke samping tetap punya garis tipis tanpa panah, supaya pengguna mouse tahu masih ada isi lain.

### Berkas berubah (7)

- `M` `dashboard_html/index.html` — menyembunyikan scrollbar
- `M` `dashboard_html/template.html` — menyembunyikan scrollbar
- `M` `docs/CHANGELOG.en.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `index.html` — menyembunyikan scrollbar
- `M` `report_assets/report.css` — menyembunyikan scrollbar
- `M` `reports/Columbus_Spatial_Analysis.html` — menyembunyikan scrollbar

---

## `4b5e481` (2026-12-29): Samakan waktu build dashboard dengan datanya dan perketat proxy asisten

Dashboard mencatat waktu build 12 Desember dan JSON hasil ekspor 2 Desember, padahal seluruh datanya sama. Proxy asisten juga menerima permintaan yang tidak datang dari situs web, dan alamat penyedia cadangannya salah.

### Ringkasan perubahan

- **Waktu build (`dashboard_html/index.html`):** sekarang sama dengan `output/json/columbus_results.json` dan berkas RDS. Tidak ada angka yang berubah.
- **Pemeriksaan baru (`tests/check_site.py`):** tes gagal kalau data di dashboard berbeda dari JSON hasil ekspor.
- **Proxy asisten (`worker/worker.js`):** pertanyaan tanpa header `Origin` ditolak, dan alamat Groq mendapat `/v1` yang tertinggal. Worker perlu di-deploy ulang supaya ini berlaku.

### Berkas berubah (5)

- `M` `dashboard_html/index.html` — waktu build data hasil ekspor
- `M` `tests/check_site.py` — membandingkan dashboard dengan JSON
- `M` `worker/worker.js` — mewajibkan origin yang diizinkan, memperbaiki alamat Groq
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.en.md` — entri ini dalam bahasa Inggris, dan hash entri sebelumnya

---

## `6779129` (2026-12-21): Atur URL Cloudflare Worker untuk asisten

Asisten dashboard sekarang memanggil Cloudflare Worker yang sudah di-deploy.

### Berkas berubah (1)

- `M` `assets/js/bot.js` — alamat Worker yang sudah di-deploy

---

## `d595943` (2026-12-21): Menambahkan Asisten Spasial hybrid dan Cloudflare Worker proxy

Menambahkan asisten data hybrid dwibahasa ("Asisten Spasial" / "Spatial Assistant") ke halaman depan dan dashboard, lengkap dengan Cloudflare Worker proxy opsional (Gemini sebagai utama, Groq sebagai cadangan) dan fallback mesin lokal otomatis tanpa internet.

### Ringkasan perubahan

- **Asisten data hybrid (`assets/js/bot.js`, `assets/data/bot-data.json`):** Tombol peluncur melayang, notifikasi sapaan, panel chat dwibahasa, dan chip contoh pertanyaan bergaya arsip statistik. Memakai angka terverifikasi untuk seluruh 32 matriks bobot, 49 wilayah, uji jackknife, dan kriteria simulasi. Berjalan 100% lokal saat `WORKER_URL` kosong dan otomatis memakai AI setelah URL Worker diisi.
- **Cloudflare Worker proxy (`worker/worker.js`, `worker/wrangler.toml`):** Worker dengan pembatasan CORS dan rate limit yang meneruskan konteks dashboard ke Gemini (`gemini-3.5-flash-lite` beserta fallback) dan Groq (`llama-3.3-70b-versatile`) tanpa mengekspos API key.
- **Integrasi halaman dan build situs (`index.html`, `dashboard_html/template.html`, `dashboard_html/index.html`, `tests/check_site.py`):** Memuat `assets/js/bot.js` di halaman depan, template dashboard, dan dashboard hasil build, serta mendaftarkan `assets/js/bot.js` dan `assets/data/bot-data.json` ke `SITE_FILES` untuk GitHub Pages.

### Berkas berubah (10)

<details>
<summary>Berkas berubah (10)</summary>

- `A` `assets/data/bot-data.json` — Ringkasan JSON terverifikasi untuk 32 matriks bobot, 49 wilayah, jackknife, dan kriteria simulasi
- `A` `assets/js/bot.js` — Widget Asisten Spasial hybrid AI + fallback lokal dwibahasa
- `A` `worker/worker.js` — Cloudflare Worker proxy (Gemini utama, Groq cadangan)
- `A` `worker/wrangler.toml` — Konfigurasi deploy Wrangler untuk `spatial-weights-bot`
- `M` `dashboard_html/index.html` — Memuat `../assets/js/bot.js`
- `M` `dashboard_html/template.html` — Memuat `../assets/js/bot.js` agar sinkron dengan dashboard hasil build
- `M` `docs/CHANGELOG.en.md` — Mengisi hash `4ce0cbc` dan mencatat perubahan ini dalam bahasa Inggris
- `M` `docs/CHANGELOG.id.md` — Mengisi hash `4ce0cbc` dan mencatat perubahan ini
- `M` `index.html` — Memuat `assets/js/bot.js` di halaman depan
- `M` `tests/check_site.py` — Menambahkan `assets/js/bot.js` dan `assets/data/bot-data.json` ke `SITE_FILES`

</details>

---

## `4ce0cbc` (2026-12-18): Gambar panel analisis spasial sesuai kebutuhan

Perbandingan LISA tampil pertama secara default. Perubahan matriks menandai panel lain untuk diperbarui saat dibuka.

### Ringkasan perubahan

- **`dashboard_html/template.html`** Tunda peta, grafik sensitivitas, hasil simulasi, dan tabel hingga tab terkait dibuka.

### Berkas berubah (5)

- `M` `dashboard_html/index.html` — Terapkan perubahan templat ke dasbor mandiri.
- `M` `dashboard_html/template.html` — Tunda peta, grafik sensitivitas, hasil simulasi, dan tabel hingga tab terkait dibuka.
- `M` `tests/test_html_dashboard.py` — Periksa panel tertunda sebelum memvalidasi angkanya.
- `M` `docs/CHANGELOG.en.md` — Catat perubahan dan tautkan commit sebelumnya.
- `M` `docs/CHANGELOG.id.md` — Catat perubahan dan tautkan commit sebelumnya.

## `c959d9e` (2026-12-16): Merapikan lokasi berkas

Memindahkan `README.id.md` ke `docs/` bersama berkas dokumentasi lainnya dan memperbarui tautan relatif di `README.md` serta `docs/README.id.md`.

### Berkas berubah (4)

- `M` `README.md` — Memperbarui tautan relatif dan struktur repositori
- `M` `docs/CHANGELOG.en.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `M` `docs/CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `R` `README.id.md` -> `docs/README.id.md` — Dipindahkan dari `README.id.md` ke `docs/README.id.md`

---

## `c84ae0d` (2026-12-14): Menambahkan Lisensi MIT

Menambahkan Lisensi MIT untuk kode, sehingga orang lain boleh memakainya ulang asalkan pemberitahuan hak cipta tetap disertakan. Kedua README kini punya bagian Lisensi, yang juga menyebutkan bahwa data, gambar, dan pustaka dari sumber lain tetap mengikuti ketentuan masing-masing.

### Berkas berubah (5)

- `A` `LICENSE` — Teks Lisensi MIT beserta pemegang hak cipta
- `M` `README.md` — Menambahkan bagian License dan mencantumkan `LICENSE` di struktur repositori
- `M` `README.id.md` — Perubahan yang sama dalam bahasa Indonesia
- `M` `docs/CHANGELOG.en.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `docs/CHANGELOG.id.md` — Perubahan yang sama dalam bahasa Indonesia

---

## `4953ebc` (2026-12-12): Menjelaskan kelompok uji LISA per matriks bobot

Setiap koreksi mencakup 49 wilayah dalam satu matriks. Queen W tetap menjadi acuan yang ditetapkan sejak awal.

### Ringkasan perubahan

- **Metode (`Columbus_Spatial_Analysis.Rmd`)** Meletakkan ukuran kelompok uji di samping rentang dari 32 matriks.
- **Interpretasi (`README.id.md`)** Membedakan sensitivitas lokal dari simulasi global Moran dan Geary.

<details><summary>Berkas berubah (9)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Meletakkan ukuran kelompok uji di samping rentang dari 32 matriks.
- `M` `README.id.md` — Membedakan sensitivitas lokal dari simulasi global Moran dan Geary.
- `M` `README.md` — Membedakan sensitivitas lokal dari simulasi global Moran dan Geary.
- `M` `dashboard_html/index.html` — Meletakkan ukuran kelompok uji di samping rentang dari 32 matriks.
- `M` `dashboard_html/template.html` — Meletakkan ukuran kelompok uji di samping rentang dari 32 matriks.
- `M` `docs/CHANGELOG.en.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `docs/CHANGELOG.id.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `index.html` — Meletakkan ukuran kelompok uji di samping rentang dari 32 matriks.
- `M` `reports/Columbus_Spatial_Analysis.html` — Meletakkan ukuran kelompok uji di samping rentang dari 32 matriks.

</details>

## `bb99c58` (2026-12-08): Menambahkan kursor grid queen

Memberi halaman depan, dasbor, dan laporan kursor yang sama: panah dengan grid ketetanggaan queen 3 kali 3 yang sel tetangganya terisi di atas elemen yang bisa diklik.

### Ringkasan perubahan

- **Kursor kustom (`index.html`, `dashboard_html/template.html`, `report_assets/report.css`):** kursor SVG data-URI dengan varian hover untuk tautan dan tombol; kolom teks tetap memakai kursor teks dan layar sentuh tidak menampilkannya. `dashboard_html/index.html` hasil build dan laporan hasil knit memuat CSS yang sama, jadi build ulang menghasilkan hal yang sama.
- **Pemeriksaan:** `tests/test_html_dashboard.py` (650 pemeriksaan angka) dan `tests/check_site.py` lolos.

### Berkas berubah (7)

- `M` `dashboard_html/index.html` — Dasbor hasil build dengan CSS kursor
- `M` `dashboard_html/template.html` — CSS kursor (sumber)
- `M` `docs/CHANGELOG.en.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `docs/CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini (bahasa Indonesia)
- `M` `index.html` — CSS kursor di halaman depan
- `M` `report_assets/report.css` — CSS kursor untuk laporan
- `M` `reports/Columbus_Spatial_Analysis.html` — Laporan hasil knit dengan CSS kursor yang sama

---

## `425dd55` (2026-12-07): Menyeragamkan pil pengalih EN dan ID serta memperluas catatan perubahan

Menata ulang pengalih bahasa EN/ID di halaman pembuka, dashboard interaktif, dan laporan hasil knit menjadi pil membulat minimalis yang seragam, serta merombak kedua catatan perubahan di `docs/` dengan daftar isi dapat diklik, ringkasan terstruktur, dan keterangan per berkas.

### Ringkasan perubahan

- **Pil pengalih halaman pembuka dan laporan (`index.html`, `report_assets/report.css`, `reports/Columbus_Spatial_Analysis.html`):** Menata ulang `.lang` menjadi pil membulat (`border-radius: 999px`) dengan sorotan pil gelap aktif, efek hover, dan dukungan `prefers-reduced-motion`.
- **Pil pengalih lengket dashboard (`dashboard_html/template.html`, `dashboard_html/index.html`):** Memperbarui `.lang-float` pada bilah tab lengket dan posisi melayang kanan-bawah seluler agar selaras dengan bentuk pil dan status fokus.
- **Perombakan catatan perubahan (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Melengkapi hash commit `584d4c5`, menambahkan Daftar Isi bertautan `github-slugger`, memperluas ringkasan naratif, dan memberi keterangan pada setiap berkas berubah.

### Berkas berubah (7)

- `M` `dashboard_html/index.html` — Membangun ulang dashboard dengan pil pengalih `.lang-float` membulat
- `M` `dashboard_html/template.html` — Menata ulang pengalih EN/ID `.lang-float` menjadi pil membulat minimalis
- `M` `docs/CHANGELOG.en.md` — Merombak catatan perubahan Inggris dengan daftar isi, ringkasan naratif, dan keterangan per berkas
- `M` `docs/CHANGELOG.id.md` — Merombak catatan perubahan Indonesia dengan daftar isi, ringkasan naratif, dan keterangan per berkas
- `M` `index.html` — Menata ulang pengalih `.lang` halaman pembuka menjadi pil membulat selaras dashboard
- `M` `report_assets/report.css` — Menata ulang pengalih `.lang` laporan menjadi pil membulat dengan fallback reduced-motion
- `M` `reports/Columbus_Spatial_Analysis.html` — Memperbarui CSS tertanam pada laporan untuk pil pengalih `.lang` membulat

---

## `584d4c5` (2026-12-06): Mengganti catatan perubahan docs dengan riwayat per commit dan daftar berkas

Menyusun ulang `docs/CHANGELOG.en.md` dan `docs/CHANGELOG.id.md` menjadi riwayat kronologis per commit lengkap dengan daftar berkas `A`/`M`/`D`/`R` untuk seluruh 15 commit sebelumnya.

### Ringkasan perubahan

- **Catatan per commit terstruktur (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Menyeragamkan tajuk dwibahasa, legenda status, ringkasan commit, dan daftar lengkap berkas dari `b41d14b` hingga `5a856ed`.

### Berkas berubah (2)

- `M` `docs/CHANGELOG.en.md` — Mengganti `docs/CHANGELOG.en.md` dengan riwayat per commit dan daftar berkas lengkap
- `M` `docs/CHANGELOG.id.md` — Mengganti `docs/CHANGELOG.id.md` dengan riwayat per commit dan daftar berkas lengkap

---

## `5a856ed` (2026-12-04): Menambahkan tampilan regret dengan pengalih Moran dan Geary pada heatmap simulasi

Melengkapi heatmap simulasi dengan pengalih Indeks (Moran's I / Geary's C) dan Tampilkan (Power / Regret), kolom `Maks (20 skenario)`, serta garis tepi 4 px yang lebih tegas untuk matriks terbaik, disertai perluasan uji Playwright.

### Ringkasan perubahan

- **Pengalih heatmap dan kolom Maks (`dashboard_html/template.html`, `dashboard_html/index.html`):** Menambahkan kontrol `#segIx2` dan `#segMeas`, menyinkronkan indeks dengan tabel simulasi, menambah kolom ringkasan ke-6 pada mode Regret, dan menebalkan garis matriks terbaik menjadi 4 px.
- **Uji Playwright otomatis (`tests/test_html_dashboard.py`):** Menambahkan 192 asersi untuk sel regret Geary's C, nilai kolom Maks, dan pengalih level (total 650 pemeriksaan).
- **Catatan perubahan (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Mencatat fitur regret heatmap dan perluasan pengujian.

### Berkas berubah (5)

- `M` `dashboard_html/index.html` — Membangun ulang dashboard dengan pengalih heatmap Power/Regret, Moran/Geary, dan tepi matriks terbaik 4 px
- `M` `dashboard_html/template.html` — Menambahkan kontrol `#segIx2` dan `#segMeas`, kolom Maks regret, serta garis tepi matriks terbaik 4 px
- `M` `docs/CHANGELOG.en.md` — Mencatat pembaruan tampilan regret heatmap simulasi di catatan perubahan Inggris
- `M` `docs/CHANGELOG.id.md` — Mencatat pembaruan tampilan regret heatmap simulasi di catatan perubahan Indonesia
- `M` `tests/test_html_dashboard.py` — Menambahkan 192 asersi Playwright untuk tampilan regret Geary's C dan kolom Maks (total 650 pemeriksaan)

---

## `92e8de0` (2026-12-04): Menambahkan pilihan kolom simulasi Moran's I atau Geary's C pada tabel matriks

Menambahkan pengalih indeks (`Moran's I` / `Geary's C`) untuk kolom simulasi pada tabel perbandingan 32 matriks sambil mempertahankan pengurutan aktif dan unduhan CSV/JSON lengkap.

### Ringkasan perubahan

- **Pengalih kolom simulasi tabel (`dashboard_html/template.html`, `dashboard_html/index.html`):** Menambahkan pengalih `#segTblIx` yang memperbarui dua kolom simulasi tanpa mereset urutan aktif maupun ekspor CSV.
- **Verifikasi Playwright (`tests/test_html_dashboard.py`):** Menambahkan 32 pemeriksaan untuk nilai `Max regret (Geary)` dan ketahanan `aria-sort` (total 458 pemeriksaan).
- **Catatan perubahan (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Mendokumentasikan pembaruan pengalih kolom tabel.

### Berkas berubah (5)

- `M` `dashboard_html/index.html` — Membangun ulang dashboard dengan pengalih indeks kolom simulasi tabel
- `M` `dashboard_html/template.html` — Menambahkan pengalih `#segTblIx` untuk menukar kolom simulasi tabel antara Moran's I dan Geary's C
- `M` `docs/CHANGELOG.en.md` — Mencatat pengalih kolom simulasi tabel di catatan perubahan Inggris
- `M` `docs/CHANGELOG.id.md` — Mencatat pengalih kolom simulasi tabel di catatan perubahan Indonesia
- `M` `tests/test_html_dashboard.py` — Menambahkan 32 pemeriksaan Playwright untuk kolom Geary/Moran dan pelestarian urutan aktif (total 458)

---

## `808bbb5` (2026-12-04): Menambahkan CSV kamus data dwibahasa dan menautkannya dari README serta dashboard

Membuat berkas CSV kamus data dwibahasa 22 baris yang mencakup seluruh atribut shapefile Columbus, geometri poligon, dan berkas contiguity GAL, lalu menautkannya di dashboard, dokumentasi dataset, dan README.

### Ringkasan perubahan

- **Kamus data dwibahasa (`data/geoda_sal/data_dictionary.csv`):** Mendokumentasikan seluruh 20 variabel tabel (`AREA` hingga `NEIGNO`), `columbus.shp`, dan `columbus.gal` beserta rentang, satuan, dan perannya dalam bahasa Inggris dan Indonesia.
- **Tautan silang (`dashboard_html/template.html`, `dashboard_html/index.html`, `README.md`, `README.id.md`, `data/geoda_sal/README*.md`, `docs/CHANGELOG.*.md`):** Menambahkan tautan langsung di panel Metode dashboard dan dokumentasi.

<details>
<summary>Berkas berubah (9)</summary>

- `M` `README.id.md` — Menautkan CSV kamus data dwibahasa dari README Indonesia
- `M` `README.md` — Menautkan CSV kamus data dwibahasa dari README Inggris
- `M` `dashboard_html/index.html` — Membangun ulang dashboard dengan tautan unduh CSV kamus data
- `M` `dashboard_html/template.html` — Menambahkan tautan CSV kamus data di panel Kamus data pada tab Metode
- `M` `data/geoda_sal/README.id.md` — Menautkan `data_dictionary.csv` pada catatan dataset Indonesia
- `M` `data/geoda_sal/README.md` — Menautkan `data_dictionary.csv` pada catatan dataset Inggris
- `A` `data/geoda_sal/data_dictionary.csv` — Menambahkan kamus data dwibahasa 22 baris yang mencakup 20 variabel, `.shp`, dan `.gal`
- `M` `docs/CHANGELOG.en.md` — Mencatat penambahan kamus data di catatan perubahan Inggris
- `M` `docs/CHANGELOG.id.md` — Mencatat penambahan kamus data di catatan perubahan Indonesia

</details>

---

## `853b21d` (2026-12-04): Menampilkan tautan slide berwarna hitam dan mencantumkan alamat dashboard serta repositori

Menyesuaikan gaya tautan pada kedua dek PowerPoint dwibahasa agar tampil hitam bergaris bawah dan mencantumkan URL langsung dashboard serta repositori GitHub pada slide Sumber.

### Ringkasan perubahan

- **Pembaruan dek presentasi (`slides/Columbus_Spatial_Weights.en.pptx`, `slides/Columbus_Spatial_Weights.id.pptx`):** Menyeragamkan warna tautan menjadi hitam bergaris bawah dan mencantumkan alamat lengkap dashboard serta repositori.
- **Catatan perubahan (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Mencatat pembaruan format tautan slide.

### Berkas berubah (4)

- `M` `docs/CHANGELOG.en.md` — Mencatat pembaruan gaya tautan slide di catatan perubahan Inggris
- `M` `docs/CHANGELOG.id.md` — Mencatat pembaruan gaya tautan slide di catatan perubahan Indonesia
- `M` `slides/Columbus_Spatial_Weights.en.pptx` — Mengatur tautan berwarna hitam bergaris bawah dan mencantumkan URL dashboard/repo di slide Sumber Inggris
- `M` `slides/Columbus_Spatial_Weights.id.pptx` — Mengatur tautan berwarna hitam bergaris bawah dan mencantumkan URL dashboard/repo di slide Sumber Indonesia

---

## `46be463` (2026-12-04): Memindahkan pengalih bahasa ke bilah tab lengket, menambah animasi muncul, dan memperluas slide

Memindahkan pengalih EN/ID dashboard ke bilah tab lengket dengan tetap menjaga parameter URL `?lang=` dan `&w=`, menambahkan animasi muncul ramah reduced-motion serta tautan matriks, dan memperluas kedua dek presentasi menjadi 16 slide.

### Ringkasan perubahan

- **Pengalih bahasa lengket dan animasi (`dashboard_html/template.html`, `dashboard_html/index.html`, `tests/test_html_dashboard.py`):** Menjaga `.lang-float` tetap mudah dijangkau saat menggulir (melayang di kanan-bawah pada ponsel), melestarikan status matriks saat ganti bahasa, dan memperbarui uji Playwright.
- **Perluasan presentasi (`slides/Columbus_Spatial_Weights.en.pptx`, `slides/Columbus_Spatial_Weights.id.pptx`):** Menambahkan dua slide tentang pembangkitan data dan simulasi ketahanan (total 16 slide).
- **Dokumentasi (`README.md`, `README.id.md`, `docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Mendokumentasikan pengalih bahasa lengket dan perilaku state URL.

<details>
<summary>Berkas berubah (9)</summary>

- `M` `README.id.md` — Mendokumentasikan pengalih bahasa di bilah tab lengket dan state URL di README Indonesia
- `M` `README.md` — Mendokumentasikan pengalih bahasa di bilah tab lengket dan state URL di README Inggris
- `M` `dashboard_html/index.html` — Membangun ulang dashboard dengan pengalih lengket `.lang-float`, animasi muncul, dan tautan matriks
- `M` `dashboard_html/template.html` — Memindahkan pengalih EN/ID ke bilah tab lengket dengan state `?lang=` + `&w=` dan menambah animasi muncul
- `M` `docs/CHANGELOG.en.md` — Mencatat pengalih bahasa lengket, animasi, dan perluasan slide di catatan perubahan Inggris
- `M` `docs/CHANGELOG.id.md` — Mencatat pengalih bahasa lengket, animasi, dan perluasan slide di catatan perubahan Indonesia
- `M` `slides/Columbus_Spatial_Weights.en.pptx` — Menambahkan slide pembangkitan data dan simulasi (total 16 slide) pada dek Inggris
- `M` `slides/Columbus_Spatial_Weights.id.pptx` — Menambahkan slide pembangkitan data dan simulasi (total 16 slide) pada dek Indonesia
- `M` `tests/test_html_dashboard.py` — Memperbarui asersi Playwright untuk pengalih bahasa lengket dan state URL

</details>

---

## `628b41e` (2026-12-04): Menyeragamkan istilah teknis bahasa Inggris di teks Indonesia dan menambah dokumen serta slide dwibahasa

Menyelaraskan istilah teknis statistik spasial berbahasa Inggris pada teks laporan, dashboard, dan dokumentasi Indonesia, menambahkan panel Glosarium, Kamus data, dan Referensi, memasangkan setiap dokumen menjadi `.en.md`/`.id.md`, serta membuat dek slide `.pptx` dwibahasa.

### Ringkasan perubahan

- **Terminologi laporan dan dashboard (`Columbus_Spatial_Analysis.Rmd`, `analysis/report_helpers.R`, `reports/Columbus_Spatial_Analysis.html`, `dashboard_html/`):** Menyeragamkan label Indonesia serta menambah panel lipat Glosarium, Kamus data, dan Referensi.
- **Pasangan dokumen dwibahasa (`docs/AI_USE.*.md`, `docs/DEPLOYMENT.*.md`, `docs/CHANGELOG.*.md`, `data/geoda_sal/README.id.md`):** Mengganti nama dokumen Inggris menjadi `.en.md` dan menambahkan pasangan bahasa Indonesia bersama `docs/CHANGELOG.en.md`.
- **Slide dan pengujian (`slides/Columbus_Spatial_Weights.*.pptx`, `tests/test_html_dashboard.py`, `README*.md`):** Menambahkan dek presentasi Inggris dan Indonesia serta memperbarui uji Playwright dashboard.

<details>
<summary>Berkas berubah (18)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Menyeragamkan istilah teknis Inggris di teks Indonesia dan memperbarui sumber laporan
- `M` `README.id.md` — Menautkan dokumen/slide dwibahasa dan menyeragamkan istilah teknis
- `M` `README.md` — Menautkan dokumen/slide dwibahasa dan menyeragamkan istilah teknis
- `M` `analysis/report_helpers.R` — Memperbarui label tabel/gambar dwibahasa dan helper glosarium laporan
- `M` `dashboard_html/index.html` — Menambahkan panel Glosarium, Kamus data, dan Referensi serta menyeragamkan istilah Indonesia
- `M` `dashboard_html/template.html` — Menambahkan panel Glosarium, Kamus data, dan Referensi serta menyeragamkan istilah Indonesia
- `A` `data/geoda_sal/README.id.md` — Menambahkan dokumentasi dataset GeoDa/SAL berbahasa Indonesia
- `M` `data/geoda_sal/README.md` — Menautkan catatan dataset Indonesia di README GeoDa/SAL Inggris
- `R` `docs/AI_USE.md` -> `docs/AI_USE.en.md` — Mengganti nama `docs/AI_USE.md` menjadi `docs/AI_USE.en.md` untuk pasangan dwibahasa
- `A` `docs/AI_USE.id.md` — Menambahkan pernyataan penggunaan AI dan log verifikasi bahasa Indonesia
- `A` `docs/CHANGELOG.en.md` — Menambahkan catatan perubahan bahasa Inggris yang selaras dengan versi Indonesia
- `M` `docs/CHANGELOG.id.md` — Memperbarui catatan perubahan Indonesia dan menautkan versi Inggris
- `R` `docs/DEPLOYMENT.md` -> `docs/DEPLOYMENT.en.md` — Mengganti nama `docs/DEPLOYMENT.md` menjadi `docs/DEPLOYMENT.en.md` untuk pasangan dwibahasa
- `A` `docs/DEPLOYMENT.id.md` — Menambahkan dokumentasi publikasi, paket R, dan pengujian bahasa Indonesia
- `M` `reports/Columbus_Spatial_Analysis.html` — Menge-knit ulang HTML laporan dwibahasa dengan istilah yang diseragamkan
- `A` `slides/Columbus_Spatial_Weights.en.pptx` — Menambahkan dek presentasi PowerPoint bahasa Inggris
- `A` `slides/Columbus_Spatial_Weights.id.pptx` — Menambahkan dek presentasi PowerPoint bahasa Indonesia
- `M` `tests/test_html_dashboard.py` — Memperbarui selektor uji dashboard untuk istilah standar dan panel referensi

</details>

---

## `253dadf` (2026-12-04): Menyeragamkan istilah simulasi bahasa Inggris pada dashboard Indonesia

Menyeragamkan istilah kriteria simulasi dan kelas ketahanan (`maximum regret`, `power`, `test size`, `Robust`, `Intermediate`, `Sensitive`) pada label dashboard dan dokumentasi berbahasa Indonesia.

### Ringkasan perubahan

- **Label UI Indonesia (`dashboard_html/template.html`, `dashboard_html/index.html`):** Mengganti padanan istilah simulasi dengan istilah teknis standar bahasa Inggris di dalam penjelasan berbahasa Indonesia.
- **Sinkronisasi dokumentasi (`README.id.md`, `docs/CHANGELOG.id.md`):** Menyelaraskan tabel simulasi di README Indonesia dan catatan perubahan.

### Berkas berubah (4)

- `M` `README.id.md` — Menyeragamkan istilah simulasi (`maximum regret`, `power`, `test size`, `Robust`) di README Indonesia
- `M` `dashboard_html/index.html` — Membangun ulang dashboard dengan istilah simulasi standar pada label bahasa Indonesia
- `M` `dashboard_html/template.html` — Memperbarui label simulasi bahasa Indonesia pada templat dashboard
- `M` `docs/CHANGELOG.id.md` — Mencatat penyeragaman istilah simulasi di catatan perubahan Indonesia

---

## `d2cc4c5` (2026-12-04): Menambahkan tabel konteks lokasi cluster High-High, rincian lisensi data, dan pernyataan penggunaan AI

Menambahkan analisis konteks lokasi untuk cluster High-High LISA yang menunjukkan keempat hotspot Queen · W berada di inti perkotaan dekat CBD, mendokumentasikan ketentuan lisensi data GeoDa/SAL, serta menambahkan pernyataan penggunaan AI dan log verifikasi.

### Ringkasan perubahan

- **Konteks lokasi cluster (`analysis/lisa_context.R`, `output/csv/27_konteks_wilayah_hh.csv`):** Menghitung indikator inti/pinggiran (`CP`), jarak ke CBD (`DISCBD`), dan frekuensi High-High di seluruh 32 matriks untuk setiap wilayah Columbus.
- **Dokumentasi dan pernyataan AI (`README.md`, `README.id.md`, `docs/AI_USE.md`, `docs/CHANGELOG.id.md`):** Merangkum temuan lokasi High-High, memperjelas lisensi data GeoDa/SAL, dan menambahkan log awal penggunaan AI.

### Berkas berubah (6)

- `M` `README.id.md` — Menambahkan temuan lokasi cluster High-High dan ketentuan lisensi data di README Indonesia
- `M` `README.md` — Menambahkan temuan lokasi cluster High-High dan ketentuan lisensi data di README Inggris
- `A` `analysis/lisa_context.R` — Menambahkan skrip R penghitung inti/pinggiran, jarak CBD, dan stabilitas matriks untuk cluster High-High
- `A` `docs/AI_USE.md` — Menambahkan pernyataan penggunaan AI dan log verifikasi awal
- `M` `docs/CHANGELOG.id.md` — Mencatat tabel konteks cluster dan pernyataan AI di catatan perubahan Indonesia
- `A` `output/csv/27_konteks_wilayah_hh.csv` — Menambahkan tabel konteks lokasi cluster High-High pada 49 wilayah Columbus

---

## `ecbcfd0` (2026-12-02): Membatasi seluruh analisis, keluaran, laporan, dashboard, dan dokumentasi khusus pada CRIME

Memfokuskan seluruh pipeline analisis, tabel keluaran, gambar, artefak RDS/JSON, laporan hasil knit, dashboard interaktif, dokumentasi, dan validasi keluaran khusus pada variabel `CRIME` sambil menjaga berkas sumber mentah `data/geoda_sal/` tetap utuh.

### Ringkasan perubahan

- **Skrip analisis dan simulasi (`Columbus_Spatial_Analysis.Rmd`, `analysis/core.Rmd`, `analysis/simulation.Rmd`):** Menghapus perulangan pada 5 variabel sosial-ekonomi lain dan menghasilkan ulang `output/rds/` serta `output/simulasi/` khusus untuk `CRIME`.
- **Pembaruan keluaran CSV, PNG, dan JSON (`output/csv/`, `output/png/`, `output/json/columbus_results.json`):** Mengganti peta choropleth/histogram 6 variabel menjadi gambar khusus `CRIME`, menghapus `26_dekomposisi_kontribusi_outlier.csv`, dan mengekspor ulang tabel CSV.
- **Laporan, dashboard, dokumen, dan uji (`reports/Columbus_Spatial_Analysis.html`, `dashboard_html/`, `README*.md`, `docs/CHANGELOG.id.md`, `tests/validate_outputs.R`):** Menge-knit ulang laporan dwibahasa, menghapus pemilih variabel di dashboard, memperbarui README, dan menyesuaikan uji validasi.

<details>
<summary>Berkas berubah (78)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Membatasi bab dan narasi laporan khusus pada variabel `CRIME`
- `M` `README.id.md` — Membatasi temuan utama, tabel, dan dokumentasi khusus pada `CRIME`
- `M` `README.md` — Membatasi temuan utama, tabel, dan dokumentasi khusus pada `CRIME`
- `M` `analysis/core.Rmd` — Membatasi perhitungan global, sensitivitas, dan LISA inti khusus pada `CRIME`
- `M` `analysis/simulation.Rmd` — Memperbarui input/keluaran simulasi untuk pipeline khusus `CRIME`
- `M` `dashboard_html/index.html` — Menghapus pemilih variabel non-CRIME dan membangun ulang dashboard khusus `CRIME`
- `M` `dashboard_html/template.html` — Menghapus pemilih variabel non-CRIME dan membangun ulang dashboard khusus `CRIME`
- `M` `docs/CHANGELOG.id.md` — Mencatat pembatasan cakupan khusus `CRIME` di catatan perubahan Indonesia
- `M` `output/csv/01_validasi_data.csv` — Menghasilkan ulang `01_validasi_data.csv` khusus untuk `CRIME`
- `M` `output/csv/01b_kesetaraan_geoda_spdata.csv` — Menghasilkan ulang `01b_kesetaraan_geoda_spdata.csv` khusus untuk `CRIME`
- `M` `output/csv/03_statistik_deskriptif.csv` — Menghasilkan ulang `03_statistik_deskriptif.csv` khusus untuk `CRIME`
- `M` `output/csv/04c_moran_geary_kontiguitas_anselin.csv` — Menghasilkan ulang `04c_moran_geary_kontiguitas_anselin.csv` khusus untuk `CRIME`
- `M` `output/csv/04d_uji_satuan_dan_centroid.csv` — Menghasilkan ulang `04d_uji_satuan_dan_centroid.csv` khusus untuk `CRIME`
- `M` `output/csv/04e_knn_centroid_vs_titik_anselin.csv` — Menghasilkan ulang `04e_knn_centroid_vs_titik_anselin.csv` khusus untuk `CRIME`
- `M` `output/csv/05_global_moran_geary_semua_spesifikasi.csv` — Menghasilkan ulang `05_global_moran_geary_semua_spesifikasi.csv` khusus untuk `CRIME`
- `M` `output/csv/05b_audit_metodologi.csv` — Menghasilkan ulang `05b_audit_metodologi.csv` khusus untuk `CRIME`
- `M` `output/csv/05c_audit_permutasi_independen.csv` — Menghasilkan ulang `05c_audit_permutasi_independen.csv` khusus untuk `CRIME`
- `M` `output/csv/05d_risiko_specification_searching.csv` — Menghasilkan ulang `05d_risiko_specification_searching.csv` khusus untuk `CRIME`
- `M` `output/csv/06_sensitivitas_numerik.csv` — Menghasilkan ulang `06_sensitivitas_numerik.csv` khusus untuk `CRIME`
- `M` `output/csv/07_sensitivitas_inferensial.csv` — Menghasilkan ulang `07_sensitivitas_inferensial.csv` khusus untuk `CRIME`
- `M` `output/csv/07b_sensitivitas_per_keluarga.csv` — Menghasilkan ulang `07b_sensitivitas_per_keluarga.csv` khusus untuk `CRIME`
- `M` `output/csv/08b_kemiringan_respons_k_dan_jarak.csv` — Menghasilkan ulang `08b_kemiringan_respons_k_dan_jarak.csv` khusus untuk `CRIME`
- `M` `output/csv/09_efek_standardisasi_pasangan.csv` — Menghasilkan ulang `09_efek_standardisasi_pasangan.csv` khusus untuk `CRIME`
- `M` `output/csv/10_efek_standardisasi_ringkasan.csv` — Menghasilkan ulang `10_efek_standardisasi_ringkasan.csv` khusus untuk `CRIME`
- `M` `output/csv/10b_efek_standardisasi_vs_keragaman_tetangga.csv` — Menghasilkan ulang `10b_efek_standardisasi_vs_keragaman_tetangga.csv` khusus untuk `CRIME`
- `M` `output/csv/11_kesepakatan_moran_geary.csv` — Menghasilkan ulang `11_kesepakatan_moran_geary.csv` khusus untuk `CRIME`
- `M` `output/csv/12_kesepakatan_ringkasan.csv` — Menghasilkan ulang `12_kesepakatan_ringkasan.csv` khusus untuk `CRIME`
- `M` `output/csv/13_jackknife_detail.csv` — Menghasilkan ulang `13_jackknife_detail.csv` khusus untuk `CRIME`
- `M` `output/csv/14_jackknife_ringkasan.csv` — Menghasilkan ulang `14_jackknife_ringkasan.csv` khusus untuk `CRIME`
- `M` `output/csv/15_transformasi_peringkat_detail.csv` — Menghasilkan ulang `15_transformasi_peringkat_detail.csv` khusus untuk `CRIME`
- `M` `output/csv/16_transformasi_peringkat_ringkasan.csv` — Menghasilkan ulang `16_transformasi_peringkat_ringkasan.csv` khusus untuk `CRIME`
- `M` `output/csv/17_perbandingan_sensitivitas_moran_geary.csv` — Menghasilkan ulang `17_perbandingan_sensitivitas_moran_geary.csv` khusus untuk `CRIME`
- `M` `output/csv/18_perbandingan_sensitivitas_hitungan.csv` — Menghasilkan ulang `18_perbandingan_sensitivitas_hitungan.csv` khusus untuk `CRIME`
- `M` `output/csv/19_lisa_semua_spesifikasi.csv` — Menghasilkan ulang `19_lisa_semua_spesifikasi.csv` khusus untuk `CRIME`
- `M` `output/csv/19b_audit_lisa.csv` — Menghasilkan ulang `19b_audit_lisa.csv` khusus untuk `CRIME`
- `M` `output/csv/19c_audit_lisa_detail.csv` — Menghasilkan ulang `19c_audit_lisa_detail.csv` khusus untuk `CRIME`
- `M` `output/csv/19f_lisa_permutasi_v1_vs_v2.csv` — Menghasilkan ulang `19f_lisa_permutasi_v1_vs_v2.csv` khusus untuk `CRIME`
- `M` `output/csv/20_lisa_ringkasan_per_spesifikasi.csv` — Menghasilkan ulang `20_lisa_ringkasan_per_spesifikasi.csv` khusus untuk `CRIME`
- `M` `output/csv/20b_sensitivitas_lokal.csv` — Menghasilkan ulang `20b_sensitivitas_lokal.csv` khusus untuk `CRIME`
- `M` `output/csv/21_lisa_stabilitas_per_wilayah.csv` — Menghasilkan ulang `21_lisa_stabilitas_per_wilayah.csv` khusus untuk `CRIME`
- `M` `output/csv/22_local_geary_dan_gistar_queen.csv` — Menghasilkan ulang `22_local_geary_dan_gistar_queen.csv` khusus untuk `CRIME`
- `M` `output/csv/23_perbandingan_lisa_gistar_localgeary.csv` — Menghasilkan ulang `23_perbandingan_lisa_gistar_localgeary.csv` khusus untuk `CRIME`
- `M` `output/csv/24_konsistensi_global_lokal.csv` — Menghasilkan ulang `24_konsistensi_global_lokal.csv` khusus untuk `CRIME`
- `M` `output/csv/25_konsistensi_global_lokal_ringkasan.csv` — Menghasilkan ulang `25_konsistensi_global_lokal_ringkasan.csv` khusus untuk `CRIME`
- `D` `output/csv/26_dekomposisi_kontribusi_outlier.csv` — Menghapus tabel multi-variabel `26_dekomposisi_kontribusi_outlier.csv`
- `M` `output/json/columbus_results.json` — Menghasilkan ulang payload JSON dashboard dengan hasil khusus `CRIME`
- `D` `output/png/01_choropleth_6_variabel.png` — Menghapus gambar 6 variabel `01_choropleth_6_variabel.png`
- `A` `output/png/01_choropleth_crime.png` — Menambahkan gambar khusus `CRIME` `01_choropleth_crime.png`
- `D` `output/png/02_histogram_6_variabel.png` — Menghapus gambar 6 variabel `02_histogram_6_variabel.png`
- `A` `output/png/02_histogram_crime.png` — Menambahkan gambar khusus `CRIME` `02_histogram_crime.png`
- `M` `output/png/03_graf_ketetanggaan.png` — Menghasilkan ulang gambar khusus `CRIME` `03_graf_ketetanggaan.png`
- `M` `output/png/04_kepadatan_ketetanggaan.png` — Menghasilkan ulang gambar khusus `CRIME` `04_kepadatan_ketetanggaan.png`
- `M` `output/png/05_matriks_bobot_heatmap.png` — Menghasilkan ulang gambar khusus `CRIME` `05_matriks_bobot_heatmap.png`
- `M` `output/png/06_global_z_semua_spesifikasi.png` — Menghasilkan ulang gambar khusus `CRIME` `06_global_z_semua_spesifikasi.png`
- `M` `output/png/07_kurva_sensitivitas_z.png` — Menghasilkan ulang gambar khusus `CRIME` `07_kurva_sensitivitas_z.png`
- `M` `output/png/08_kurva_sensitivitas_ukuran_efek.png` — Menghasilkan ulang gambar khusus `CRIME` `08_kurva_sensitivitas_ukuran_efek.png`
- `M` `output/png/09_agreement_heatmap.png` — Menghasilkan ulang gambar khusus `CRIME` `09_agreement_heatmap.png`
- `M` `output/png/10_scatter_z_moran_vs_geary.png` — Menghasilkan ulang gambar khusus `CRIME` `10_scatter_z_moran_vs_geary.png`
- `M` `output/png/11_jackknife_influence.png` — Menghasilkan ulang gambar khusus `CRIME` `11_jackknife_influence.png`
- `M` `output/png/12_perbandingan_sensitivitas_moran_geary.png` — Menghasilkan ulang gambar khusus `CRIME` `12_perbandingan_sensitivitas_moran_geary.png`
- `M` `output/png/13_lisa_cluster_map_acuan_fdr.png` — Menghasilkan ulang gambar khusus `CRIME` `13_lisa_cluster_map_acuan_fdr.png`
- `M` `output/png/14_lisa_cluster_map_acuan_pmentah.png` — Menghasilkan ulang gambar khusus `CRIME` `14_lisa_cluster_map_acuan_pmentah.png`
- `M` `output/png/15_lisa_significance_map_acuan.png` — Menghasilkan ulang gambar khusus `CRIME` `15_lisa_significance_map_acuan.png`
- `M` `output/png/16_lisa_stabilitas_vs_acuan.png` — Menghasilkan ulang gambar khusus `CRIME` `16_lisa_stabilitas_vs_acuan.png`
- `M` `output/png/17_lisa_kelas_per_wilayah_CRIME.png` — Menghasilkan ulang gambar khusus `CRIME` `17_lisa_kelas_per_wilayah_CRIME.png`
- `M` `output/png/18_getis_ord_gistar_queen.png` — Menghasilkan ulang gambar khusus `CRIME` `18_getis_ord_gistar_queen.png`
- `M` `output/png/19_local_geary_queen.png` — Menghasilkan ulang gambar khusus `CRIME` `19_local_geary_queen.png`
- `M` `output/png/20_moran_scatterplot_acuan.png` — Menghasilkan ulang gambar khusus `CRIME` `20_moran_scatterplot_acuan.png`
- `M` `output/rds/columbus_results.rds` — Memperbarui objek R tersimpan `columbus_results.rds` khusus `CRIME`
- `M` `output/rds/simulasi_crime.rds` — Memperbarui objek R tersimpan `simulasi_crime.rds` khusus `CRIME`
- `M` `output/rds/weights_listw.rds` — Memperbarui objek R tersimpan `weights_listw.rds` khusus `CRIME`
- `M` `output/simulasi/S02_hasil_simulasi_lengkap.csv` — Menghasilkan ulang artefak simulasi `S02_hasil_simulasi_lengkap.csv` untuk `CRIME`
- `M` `output/simulasi/S05_ukuran_uji.png` — Menghasilkan ulang artefak simulasi `S05_ukuran_uji.png` untuk `CRIME`
- `M` `output/simulasi/S07_daya_tingkat050.png` — Menghasilkan ulang artefak simulasi `S07_daya_tingkat050.png` untuk `CRIME`
- `M` `output/simulasi/S08_kurva_daya.png` — Menghasilkan ulang artefak simulasi `S08_kurva_daya.png` untuk `CRIME`
- `M` `output/simulasi/simulasi_crime.json` — Menghasilkan ulang artefak simulasi `simulasi_crime.json` untuk `CRIME`
- `M` `reports/Columbus_Spatial_Analysis.html` — Menge-knit ulang laporan dwibahasa mandiri khusus `CRIME`
- `M` `tests/validate_outputs.R` — Memperbarui asersi validasi keluaran untuk tabel dan gambar khusus `CRIME`

</details>

---

## `2d1e908` (2026-11-30): Membersihkan kode CSS, JS, dan R tak terpakai, menerjemahkan komentar internal, dan menyelaraskan aset

Menghapus blok kode CSS, JavaScript, dan R yang tidak terpakai di seluruh repositori, menerjemahkan komentar sumber internal ke bahasa Inggris agar seragam, serta menyelaraskan ulang dashboard, laporan, dan rangkaian uji otomatis.

### Ringkasan perubahan

- **Perapihan analisis R dan laporan (`Columbus_Spatial_Analysis.Rmd`, `analysis/core.Rmd`, `analysis/report_helpers.R`, `analysis/simulation.Rmd`):** Menghapus kode mati dan menerjemahkan komentar R internal ke bahasa Inggris.
- **Sinkronisasi frontend dan laporan (`dashboard_html/template.html`, `dashboard_html/index.html`, `report_assets/report.css`, `reports/Columbus_Spatial_Analysis.html`, `docs/DEPLOYMENT.md`):** Memangkas aturan CSS/JS tak terpakai dan menyelaraskan ulang HTML hasil build.
- **Perapihan rangkaian uji (`tests/check_reproducibility.R`, `tests/test_html_dashboard.py`, `tests/validate_outputs.R`):** Menerjemahkan komentar uji internal ke bahasa Inggris.

<details>
<summary>Berkas berubah (12)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Menghapus kode R mati dan menerjemahkan komentar internal ke Inggris di `Columbus_Spatial_Analysis.Rmd`
- `M` `analysis/core.Rmd` — Menghapus kode R mati dan menerjemahkan komentar internal ke Inggris di `core.Rmd`
- `M` `analysis/report_helpers.R` — Menghapus kode R mati dan menerjemahkan komentar internal ke Inggris di `report_helpers.R`
- `M` `analysis/simulation.Rmd` — Menghapus kode R mati dan menerjemahkan komentar internal ke Inggris di `simulation.Rmd`
- `M` `dashboard_html/index.html` — Membersihkan CSS/JS tak terpakai dan menyelaraskan komentar internal Inggris di dashboard
- `M` `dashboard_html/template.html` — Membersihkan CSS/JS tak terpakai dan menyelaraskan komentar internal Inggris di dashboard
- `M` `docs/DEPLOYMENT.md` — Perapihan teks minor pada panduan deployment
- `M` `report_assets/report.css` — Menghapus selektor CSS tak terpakai pada stylesheet laporan
- `M` `reports/Columbus_Spatial_Analysis.html` — Membangun ulang HTML laporan dengan aset CSS yang sudah dibersihkan
- `M` `tests/check_reproducibility.R` — Menerjemahkan komentar uji internal ke Inggris di `check_reproducibility.R`
- `M` `tests/test_html_dashboard.py` — Menerjemahkan komentar uji internal ke Inggris di `test_html_dashboard.py`
- `M` `tests/validate_outputs.R` — Menerjemahkan komentar uji internal ke Inggris di `validate_outputs.R`

</details>

---

## `750b864` (2026-11-26): Memperluas panduan tab dashboard dan menambahkan petunjuk server lokal di README

Memperluas kedua README dengan panduan membaca tiap tab untuk 7 tab dashboard interaktif serta petunjuk menjalankan server lokal `python -m http.server 8000`.

### Ringkasan perubahan

- **Panduan dashboard dan cara jalan lokal (`README.md`, `README.id.md`):** Menambahkan deskripsi tepat untuk ketujuh tab dashboard dan URL server HTTP lokal.

### Berkas berubah (2)

- `M` `README.id.md` — Memperluas panduan membaca tiap tab dan petunjuk server HTTP lokal di README Indonesia
- `M` `README.md` — Memperluas panduan membaca tiap tab dan petunjuk server HTTP lokal di README Inggris

---

## `70b57eb` (2026-11-21): Memperbaiki event klik ganda pada tombol matriks rekomendasi dan penyesuaian animasi pada pengujian

Menghapus event listener klik ganda pada tombol matriks rekomendasi di templat/build dashboard dan memastikan animasi CSS selesai sebelum Playwright memverifikasi status DOM.

### Ringkasan perubahan

- **Perbaikan listener ganda (`dashboard_html/template.html`, `dashboard_html/index.html`):** Menghapus pengikatan ganda event handler klik pada tombol matriks rekomendasi.
- **Stabilitas pengujian (`tests/test_html_dashboard.py`):** Menunggu animasi selesai sebelum memeriksa status dashboard interaktif.

### Berkas berubah (3)

- `M` `dashboard_html/index.html` — Membangun ulang dashboard tanpa listener klik ganda pada tombol matriks rekomendasi
- `M` `dashboard_html/template.html` — Menghapus event handler klik ganda pada tombol matriks rekomendasi
- `M` `tests/test_html_dashboard.py` — Menunggu animasi selesai sebelum pemeriksaan DOM Playwright

---

## `60e5c78` (2026-11-21): Mendesain ulang dashboard dan laporan dengan ilustrasi sampul serta tema arsip statistik

Menerapkan identitas visual arsip statistik yang seragam pada halaman pembuka, laporan hasil knit, dashboard, dan seluruh grafik keluaran menggunakan palet R bersama (`analysis/style.R`), tipografi Source Serif 4, serta ilustrasi sampul khusus.

### Ringkasan perubahan

- **Tema arsip bersama dan aset (`analysis/style.R`, `assets/cover/*.webp`, `assets/fonts/source-serif-4-*`):** Memperkenalkan satu palet warna per kelas, variasi ilustrasi sampul, dan font Source Serif 4 lokal.
- **Pembaruan grafik, laporan, halaman pembuka, dan dashboard (`Columbus_Spatial_Analysis.Rmd`, `analysis/`, `output/`, `report_assets/`, `reports/`, `index.html`, `dashboard_html/`):** Menghasilkan ulang seluruh gambar PNG, menge-knit ulang laporan HTML dwibahasa, serta mendesain ulang dashboard dan halaman pembuka.
- **Pengujian dan dokumentasi (`tests/check_site.py`, `tests/test_html_dashboard.py`, `README*.md`, `docs/CHANGELOG.id.md`):** Memperbarui uji situs/browser dan dokumentasi sesuai antarmuka baru.

<details>
<summary>Berkas berubah (46)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Memperbarui `Columbus_Spatial_Analysis.Rmd` agar memakai palet arsip bersama dan tata letak laporan baru
- `M` `README.id.md` — Memperbarui teks README untuk desain ulang dashboard dan laporan
- `M` `README.md` — Memperbarui teks README untuk desain ulang dashboard dan laporan
- `M` `analysis/core.Rmd` — Memperbarui `core.Rmd` agar memakai palet arsip bersama dan tata letak laporan baru
- `M` `analysis/report_helpers.R` — Memperbarui `report_helpers.R` agar memakai palet arsip bersama dan tata letak laporan baru
- `M` `analysis/simulation.Rmd` — Memperbarui `simulation.Rmd` agar memakai palet arsip bersama dan tata letak laporan baru
- `A` `analysis/style.R` — Menambahkan palet warna dan tema ggplot2 arsip statistik bersama
- `A` `assets/cover/rumah-dan-kendaraan-1200.webp` — Menambahkan ilustrasi sampul `rumah-dan-kendaraan-1200.webp`
- `A` `assets/cover/rumah-dan-kendaraan-800.webp` — Menambahkan ilustrasi sampul `rumah-dan-kendaraan-800.webp`
- `A` `assets/fonts/OFL-SourceSerif4.txt` — Menambahkan aset font Source Serif 4 `OFL-SourceSerif4.txt`
- `A` `assets/fonts/source-serif-4-latin-600-normal.woff2` — Menambahkan aset font Source Serif 4 `source-serif-4-latin-600-normal.woff2`
- `M` `dashboard_html/index.html` — Mendesain ulang dashboard dwibahasa dengan tema arsip statistik dan palet bersama
- `M` `dashboard_html/template.html` — Mendesain ulang dashboard dwibahasa dengan tema arsip statistik dan palet bersama
- `M` `docs/CHANGELOG.id.md` — Mencatat desain ulang dashboard dan laporan di catatan perubahan Indonesia
- `M` `index.html` — Mendesain ulang halaman pembuka dengan ilustrasi sampul dan tipografi arsip
- `M` `output/json/columbus_results.json` — Menghasilkan ulang `columbus_results.json` dengan gaya arsip terpadu
- `M` `output/png/01_choropleth_6_variabel.png` — Menghasilkan ulang `01_choropleth_6_variabel.png` dengan gaya arsip terpadu
- `M` `output/png/02_histogram_6_variabel.png` — Menghasilkan ulang `02_histogram_6_variabel.png` dengan gaya arsip terpadu
- `M` `output/png/03_graf_ketetanggaan.png` — Menghasilkan ulang `03_graf_ketetanggaan.png` dengan gaya arsip terpadu
- `M` `output/png/04_kepadatan_ketetanggaan.png` — Menghasilkan ulang `04_kepadatan_ketetanggaan.png` dengan gaya arsip terpadu
- `M` `output/png/05_matriks_bobot_heatmap.png` — Menghasilkan ulang `05_matriks_bobot_heatmap.png` dengan gaya arsip terpadu
- `M` `output/png/06_global_z_semua_spesifikasi.png` — Menghasilkan ulang `06_global_z_semua_spesifikasi.png` dengan gaya arsip terpadu
- `M` `output/png/07_kurva_sensitivitas_z.png` — Menghasilkan ulang `07_kurva_sensitivitas_z.png` dengan gaya arsip terpadu
- `M` `output/png/08_kurva_sensitivitas_ukuran_efek.png` — Menghasilkan ulang `08_kurva_sensitivitas_ukuran_efek.png` dengan gaya arsip terpadu
- `M` `output/png/09_agreement_heatmap.png` — Menghasilkan ulang `09_agreement_heatmap.png` dengan gaya arsip terpadu
- `M` `output/png/10_scatter_z_moran_vs_geary.png` — Menghasilkan ulang `10_scatter_z_moran_vs_geary.png` dengan gaya arsip terpadu
- `M` `output/png/11_jackknife_influence.png` — Menghasilkan ulang `11_jackknife_influence.png` dengan gaya arsip terpadu
- `M` `output/png/12_perbandingan_sensitivitas_moran_geary.png` — Menghasilkan ulang `12_perbandingan_sensitivitas_moran_geary.png` dengan gaya arsip terpadu
- `M` `output/png/13_lisa_cluster_map_acuan_fdr.png` — Menghasilkan ulang `13_lisa_cluster_map_acuan_fdr.png` dengan gaya arsip terpadu
- `M` `output/png/14_lisa_cluster_map_acuan_pmentah.png` — Menghasilkan ulang `14_lisa_cluster_map_acuan_pmentah.png` dengan gaya arsip terpadu
- `M` `output/png/15_lisa_significance_map_acuan.png` — Menghasilkan ulang `15_lisa_significance_map_acuan.png` dengan gaya arsip terpadu
- `M` `output/png/16_lisa_stabilitas_vs_acuan.png` — Menghasilkan ulang `16_lisa_stabilitas_vs_acuan.png` dengan gaya arsip terpadu
- `M` `output/png/17_lisa_kelas_per_wilayah_CRIME.png` — Menghasilkan ulang `17_lisa_kelas_per_wilayah_CRIME.png` dengan gaya arsip terpadu
- `M` `output/png/18_getis_ord_gistar_queen.png` — Menghasilkan ulang `18_getis_ord_gistar_queen.png` dengan gaya arsip terpadu
- `M` `output/png/19_local_geary_queen.png` — Menghasilkan ulang `19_local_geary_queen.png` dengan gaya arsip terpadu
- `M` `output/png/20_moran_scatterplot_acuan.png` — Menghasilkan ulang `20_moran_scatterplot_acuan.png` dengan gaya arsip terpadu
- `M` `output/rds/columbus_results.rds` — Menghasilkan ulang `columbus_results.rds` dengan gaya arsip terpadu
- `M` `output/simulasi/S05_ukuran_uji.png` — Menghasilkan ulang `S05_ukuran_uji.png` dengan gaya arsip terpadu
- `M` `output/simulasi/S07_daya_tingkat050.png` — Menghasilkan ulang `S07_daya_tingkat050.png` dengan gaya arsip terpadu
- `M` `output/simulasi/S08_kurva_daya.png` — Menghasilkan ulang `S08_kurva_daya.png` dengan gaya arsip terpadu
- `M` `report_assets/report.css` — Memperbarui aset laporan `report.css` untuk tema arsip
- `M` `report_assets/report.js` — Memperbarui aset laporan `report.js` untuk tema arsip
- `M` `report_assets/template.html` — Memperbarui aset laporan `template.html` untuk tema arsip
- `M` `reports/Columbus_Spatial_Analysis.html` — Menge-knit ulang laporan dwibahasa dengan ilustrasi sampul dan tipografi Source Serif 4
- `M` `tests/check_site.py` — Memperbarui pemeriksaan otomatis di `check_site.py` untuk tata letak baru
- `M` `tests/test_html_dashboard.py` — Memperbarui pemeriksaan otomatis di `test_html_dashboard.py` untuk tata letak baru

</details>

---

## `4dd6488` (2026-11-21): Memperbarui tautan dan deskripsi pada README dwibahasa

Menyempurnakan deskripsi ringkasan proyek serta tautan halaman dan repositori aktif pada `README.md` dan `README.id.md`.

### Ringkasan perubahan

- **Tautan README (`README.md`, `README.id.md`):** Memperbarui tautan situs aktif dan kalimat ringkasan di kedua bahasa.

### Berkas berubah (2)

- `M` `README.id.md` — Memperbarui tautan dan ringkasan di README Indonesia
- `M` `README.md` — Memperbarui tautan dan ringkasan di README Inggris

---

## `b41d14b` (2026-11-18): Unggahan awal kritik sensitivitas matriks bobot spasial Columbus, laporan, simulasi, dan dashboard

Rilis awal repositori yang memuat analisis sensitivitas matriks bobot spasial berbasis R Markdown untuk dataset Columbus 1980, simulasi ketahanan 1,6 juta uji, laporan HTML dwibahasa mandiri, dashboard interaktif 7 tab, workflow GitHub Pages, serta rangkaian uji verifikasi otomatis.

### Ringkasan perubahan

- **Analisis R dan simulasi reprodusibel (`Columbus_Spatial_Analysis.Rmd`, `analysis/`, `renv.lock`, `data/geoda_sal/`):** Mengimplementasikan Moran's I/Geary's C global, jackknife, transformasi peringkat, LISA/Gi*/Local Geary, dan simulasi 5 pola pada 32 matriks bobot beserta seluruh keluaran CSV/PNG/JSON/RDS.
- **Laporan web dan dashboard dwibahasa (`index.html`, `report_assets/`, `reports/`, `dashboard_html/`, `assets/fonts/`):** Menerbitkan laporan HTML hasil knit dan dashboard interaktif dengan hasil JSON tertanam.
- **Deployment, dokumentasi, dan rangkaian uji (`.github/workflows/pages.yml`, `README*.md`, `docs/`, `tests/`, `requirements-test.txt`):** Mengatur publikasi GitHub Pages serta menambahkan validasi R dan pemeriksaan browser Playwright.

<details>
<summary>Berkas berubah (112)</summary>

- `A` `.github/workflows/pages.yml` — Workflow deployment GitHub Pages awal
- `A` `.gitignore` — Aturan `.gitignore` awal untuk cache R dan Python
- `A` `Columbus_Spatial_Analysis.Rmd` — Laporan R Markdown utama awal yang menjalankan seluruh modul analisis
- `A` `README.id.md` — README dwibahasa awal yang mendokumentasikan cakupan dan metode proyek
- `A` `README.md` — README dwibahasa awal yang mendokumentasikan cakupan dan metode proyek
- `A` `analysis/core.Rmd` — Modul analisis awal `core.Rmd`
- `A` `analysis/report_helpers.R` — Modul analisis awal `report_helpers.R`
- `A` `analysis/simulation.Rmd` — Modul analisis awal `simulation.Rmd`
- `A` `assets/fonts/OFL-Inter.txt` — Aset font Inter bawaan awal `OFL-Inter.txt`
- `A` `assets/fonts/inter-latin-400-normal.woff2` — Aset font Inter bawaan awal `inter-latin-400-normal.woff2`
- `A` `assets/fonts/inter-latin-500-normal.woff2` — Aset font Inter bawaan awal `inter-latin-500-normal.woff2`
- `A` `assets/fonts/inter-latin-600-normal.woff2` — Aset font Inter bawaan awal `inter-latin-600-normal.woff2`
- `A` `assets/fonts/inter-latin-700-normal.woff2` — Aset font Inter bawaan awal `inter-latin-700-normal.woff2`
- `A` `dashboard_html/index.html` — Berkas dashboard interaktif awal `index.html`
- `A` `dashboard_html/template.html` — Berkas dashboard interaktif awal `template.html`
- `A` `data/geoda_sal/README.md` — Berkas dataset Columbus GeoDa/SAL awal `README.md`
- `A` `data/geoda_sal/columbus.dbf` — Berkas dataset Columbus GeoDa/SAL awal `columbus.dbf`
- `A` `data/geoda_sal/columbus.gal` — Berkas dataset Columbus GeoDa/SAL awal `columbus.gal`
- `A` `data/geoda_sal/columbus.html` — Berkas dataset Columbus GeoDa/SAL awal `columbus.html`
- `A` `data/geoda_sal/columbus.shp` — Berkas dataset Columbus GeoDa/SAL awal `columbus.shp`
- `A` `data/geoda_sal/columbus.shx` — Berkas dataset Columbus GeoDa/SAL awal `columbus.shx`
- `A` `docs/CHANGELOG.id.md` — Catatan perubahan bahasa Indonesia awal
- `A` `docs/DEPLOYMENT.md` — Panduan deployment dan paket awal
- `A` `index.html` — Halaman pembuka awal yang menautkan laporan dan dashboard
- `A` `output/csv/01_validasi_data.csv` — Tabel analisis ekspor awal `01_validasi_data.csv`
- `A` `output/csv/01b_kesetaraan_geoda_spdata.csv` — Tabel analisis ekspor awal `01b_kesetaraan_geoda_spdata.csv`
- `A` `output/csv/02_cek_skala_koordinat.csv` — Tabel analisis ekspor awal `02_cek_skala_koordinat.csv`
- `A` `output/csv/03_statistik_deskriptif.csv` — Tabel analisis ekspor awal `03_statistik_deskriptif.csv`
- `A` `output/csv/04_matriks_bobot_ringkasan.csv` — Tabel analisis ekspor awal `04_matriks_bobot_ringkasan.csv`
- `A` `output/csv/04b_validasi_kontiguitas.csv` — Tabel analisis ekspor awal `04b_validasi_kontiguitas.csv`
- `A` `output/csv/04c_moran_geary_kontiguitas_anselin.csv` — Tabel analisis ekspor awal `04c_moran_geary_kontiguitas_anselin.csv`
- `A` `output/csv/04d_uji_satuan_dan_centroid.csv` — Tabel analisis ekspor awal `04d_uji_satuan_dan_centroid.csv`
- `A` `output/csv/04e_knn_centroid_vs_titik_anselin.csv` — Tabel analisis ekspor awal `04e_knn_centroid_vs_titik_anselin.csv`
- `A` `output/csv/05_global_moran_geary_semua_spesifikasi.csv` — Tabel analisis ekspor awal `05_global_moran_geary_semua_spesifikasi.csv`
- `A` `output/csv/05b_audit_metodologi.csv` — Tabel analisis ekspor awal `05b_audit_metodologi.csv`
- `A` `output/csv/05c_audit_permutasi_independen.csv` — Tabel analisis ekspor awal `05c_audit_permutasi_independen.csv`
- `A` `output/csv/05d_risiko_specification_searching.csv` — Tabel analisis ekspor awal `05d_risiko_specification_searching.csv`
- `A` `output/csv/06_sensitivitas_numerik.csv` — Tabel analisis ekspor awal `06_sensitivitas_numerik.csv`
- `A` `output/csv/07_sensitivitas_inferensial.csv` — Tabel analisis ekspor awal `07_sensitivitas_inferensial.csv`
- `A` `output/csv/07b_sensitivitas_per_keluarga.csv` — Tabel analisis ekspor awal `07b_sensitivitas_per_keluarga.csv`
- `A` `output/csv/08b_kemiringan_respons_k_dan_jarak.csv` — Tabel analisis ekspor awal `08b_kemiringan_respons_k_dan_jarak.csv`
- `A` `output/csv/09_efek_standardisasi_pasangan.csv` — Tabel analisis ekspor awal `09_efek_standardisasi_pasangan.csv`
- `A` `output/csv/10_efek_standardisasi_ringkasan.csv` — Tabel analisis ekspor awal `10_efek_standardisasi_ringkasan.csv`
- `A` `output/csv/10b_efek_standardisasi_vs_keragaman_tetangga.csv` — Tabel analisis ekspor awal `10b_efek_standardisasi_vs_keragaman_tetangga.csv`
- `A` `output/csv/11_kesepakatan_moran_geary.csv` — Tabel analisis ekspor awal `11_kesepakatan_moran_geary.csv`
- `A` `output/csv/12_kesepakatan_ringkasan.csv` — Tabel analisis ekspor awal `12_kesepakatan_ringkasan.csv`
- `A` `output/csv/13_jackknife_detail.csv` — Tabel analisis ekspor awal `13_jackknife_detail.csv`
- `A` `output/csv/14_jackknife_ringkasan.csv` — Tabel analisis ekspor awal `14_jackknife_ringkasan.csv`
- `A` `output/csv/15_transformasi_peringkat_detail.csv` — Tabel analisis ekspor awal `15_transformasi_peringkat_detail.csv`
- `A` `output/csv/16_transformasi_peringkat_ringkasan.csv` — Tabel analisis ekspor awal `16_transformasi_peringkat_ringkasan.csv`
- `A` `output/csv/17_perbandingan_sensitivitas_moran_geary.csv` — Tabel analisis ekspor awal `17_perbandingan_sensitivitas_moran_geary.csv`
- `A` `output/csv/18_perbandingan_sensitivitas_hitungan.csv` — Tabel analisis ekspor awal `18_perbandingan_sensitivitas_hitungan.csv`
- `A` `output/csv/19_lisa_semua_spesifikasi.csv` — Tabel analisis ekspor awal `19_lisa_semua_spesifikasi.csv`
- `A` `output/csv/19b_audit_lisa.csv` — Tabel analisis ekspor awal `19b_audit_lisa.csv`
- `A` `output/csv/19c_audit_lisa_detail.csv` — Tabel analisis ekspor awal `19c_audit_lisa_detail.csv`
- `A` `output/csv/19d_crime_global_vs_fdr.csv` — Tabel analisis ekspor awal `19d_crime_global_vs_fdr.csv`
- `A` `output/csv/19e_crime_lisa_queenW_urut_p.csv` — Tabel analisis ekspor awal `19e_crime_lisa_queenW_urut_p.csv`
- `A` `output/csv/19f_lisa_permutasi_v1_vs_v2.csv` — Tabel analisis ekspor awal `19f_lisa_permutasi_v1_vs_v2.csv`
- `A` `output/csv/20_lisa_ringkasan_per_spesifikasi.csv` — Tabel analisis ekspor awal `20_lisa_ringkasan_per_spesifikasi.csv`
- `A` `output/csv/20b_sensitivitas_lokal.csv` — Tabel analisis ekspor awal `20b_sensitivitas_lokal.csv`
- `A` `output/csv/21_lisa_stabilitas_per_wilayah.csv` — Tabel analisis ekspor awal `21_lisa_stabilitas_per_wilayah.csv`
- `A` `output/csv/22_local_geary_dan_gistar_queen.csv` — Tabel analisis ekspor awal `22_local_geary_dan_gistar_queen.csv`
- `A` `output/csv/23_perbandingan_lisa_gistar_localgeary.csv` — Tabel analisis ekspor awal `23_perbandingan_lisa_gistar_localgeary.csv`
- `A` `output/csv/24_konsistensi_global_lokal.csv` — Tabel analisis ekspor awal `24_konsistensi_global_lokal.csv`
- `A` `output/csv/25_konsistensi_global_lokal_ringkasan.csv` — Tabel analisis ekspor awal `25_konsistensi_global_lokal_ringkasan.csv`
- `A` `output/csv/26_dekomposisi_kontribusi_outlier.csv` — Tabel analisis ekspor awal `26_dekomposisi_kontribusi_outlier.csv`
- `A` `output/json/columbus_results.json` — Payload JSON hasil dashboard awal
- `A` `output/png/01_choropleth_6_variabel.png` — Gambar keluaran awal `01_choropleth_6_variabel.png`
- `A` `output/png/02_histogram_6_variabel.png` — Gambar keluaran awal `02_histogram_6_variabel.png`
- `A` `output/png/03_graf_ketetanggaan.png` — Gambar keluaran awal `03_graf_ketetanggaan.png`
- `A` `output/png/04_kepadatan_ketetanggaan.png` — Gambar keluaran awal `04_kepadatan_ketetanggaan.png`
- `A` `output/png/05_matriks_bobot_heatmap.png` — Gambar keluaran awal `05_matriks_bobot_heatmap.png`
- `A` `output/png/06_global_z_semua_spesifikasi.png` — Gambar keluaran awal `06_global_z_semua_spesifikasi.png`
- `A` `output/png/07_kurva_sensitivitas_z.png` — Gambar keluaran awal `07_kurva_sensitivitas_z.png`
- `A` `output/png/08_kurva_sensitivitas_ukuran_efek.png` — Gambar keluaran awal `08_kurva_sensitivitas_ukuran_efek.png`
- `A` `output/png/09_agreement_heatmap.png` — Gambar keluaran awal `09_agreement_heatmap.png`
- `A` `output/png/10_scatter_z_moran_vs_geary.png` — Gambar keluaran awal `10_scatter_z_moran_vs_geary.png`
- `A` `output/png/11_jackknife_influence.png` — Gambar keluaran awal `11_jackknife_influence.png`
- `A` `output/png/12_perbandingan_sensitivitas_moran_geary.png` — Gambar keluaran awal `12_perbandingan_sensitivitas_moran_geary.png`
- `A` `output/png/13_lisa_cluster_map_acuan_fdr.png` — Gambar keluaran awal `13_lisa_cluster_map_acuan_fdr.png`
- `A` `output/png/14_lisa_cluster_map_acuan_pmentah.png` — Gambar keluaran awal `14_lisa_cluster_map_acuan_pmentah.png`
- `A` `output/png/15_lisa_significance_map_acuan.png` — Gambar keluaran awal `15_lisa_significance_map_acuan.png`
- `A` `output/png/16_lisa_stabilitas_vs_acuan.png` — Gambar keluaran awal `16_lisa_stabilitas_vs_acuan.png`
- `A` `output/png/17_lisa_kelas_per_wilayah_CRIME.png` — Gambar keluaran awal `17_lisa_kelas_per_wilayah_CRIME.png`
- `A` `output/png/18_getis_ord_gistar_queen.png` — Gambar keluaran awal `18_getis_ord_gistar_queen.png`
- `A` `output/png/19_local_geary_queen.png` — Gambar keluaran awal `19_local_geary_queen.png`
- `A` `output/png/20_moran_scatterplot_acuan.png` — Gambar keluaran awal `20_moran_scatterplot_acuan.png`
- `A` `output/rds/columbus_results.rds` — Objek data R tersimpan awal `columbus_results.rds`
- `A` `output/rds/simulasi_crime.rds` — Objek data R tersimpan awal `simulasi_crime.rds`
- `A` `output/rds/weights_listw.rds` — Objek data R tersimpan awal `weights_listw.rds`
- `A` `output/simulasi/S01_uji_komputasi.csv` — Keluaran simulasi awal `S01_uji_komputasi.csv`
- `A` `output/simulasi/S02_hasil_simulasi_lengkap.csv` — Keluaran simulasi awal `S02_hasil_simulasi_lengkap.csv`
- `A` `output/simulasi/S02a_kalibrasi_kekuatan.csv` — Keluaran simulasi awal `S02a_kalibrasi_kekuatan.csv`
- `A` `output/simulasi/S02b_grid_kalibrasi.csv` — Keluaran simulasi awal `S02b_grid_kalibrasi.csv`
- `A` `output/simulasi/S03_uji_komputasi_simulasi.csv` — Keluaran simulasi awal `S03_uji_komputasi_simulasi.csv`
- `A` `output/simulasi/S04_analitik_vs_permutasi.csv` — Keluaran simulasi awal `S04_analitik_vs_permutasi.csv`
- `A` `output/simulasi/S05_ukuran_uji.png` — Keluaran simulasi awal `S05_ukuran_uji.png`
- `A` `output/simulasi/S06_kriteria_per_matriks.csv` — Keluaran simulasi awal `S06_kriteria_per_matriks.csv`
- `A` `output/simulasi/S07_daya_tingkat050.png` — Keluaran simulasi awal `S07_daya_tingkat050.png`
- `A` `output/simulasi/S08_kurva_daya.png` — Keluaran simulasi awal `S08_kurva_daya.png`
- `A` `output/simulasi/S09_kepekaan_aturan.csv` — Keluaran simulasi awal `S09_kepekaan_aturan.csv`
- `A` `output/simulasi/simulasi_crime.json` — Keluaran simulasi awal `simulasi_crime.json`
- `A` `renv.lock` — Berkas lock `renv` awal untuk mengunci versi paket R
- `A` `report_assets/report.css` — Aset laporan awal `report.css`
- `A` `report_assets/report.js` — Aset laporan awal `report.js`
- `A` `report_assets/template.html` — Aset laporan awal `template.html`
- `A` `reports/Columbus_Spatial_Analysis.html` — Laporan HTML mandiri hasil knit awal
- `A` `requirements-test.txt` — Dependensi uji Python awal untuk pemeriksaan Playwright
- `A` `tests/check_reproducibility.R` — Skrip uji otomatis awal `check_reproducibility.R`
- `A` `tests/check_site.py` — Skrip uji otomatis awal `check_site.py`
- `A` `tests/test_html_dashboard.py` — Skrip uji otomatis awal `test_html_dashboard.py`
- `A` `tests/validate_outputs.R` — Skrip uji otomatis awal `validate_outputs.R`

</details>
