# Publikasi, dependensi, dan pengujian

[English](DEPLOYMENT.en.md)

## Situs web (GitHub Pages)

Situs web terdiri atas halaman depan `index.html`, laporan hasil knit `reports/Columbus_Spatial_Analysis.html`,
dan dashboard `dashboard_html/index.html`. Laporan dan dashboard berdiri sendiri (gambar, data, dan font
disematkan), dan semua tautan di antaranya relatif, sehingga berkas yang sama bisa dibuka dari folder lokal
maupun dari `https://<user>.github.io/<repository>/`.

Pengaturan sekali saja: di repositori, buka **Settings > Pages > Build and deployment** dan atur **Source**
ke **GitHub Actions**. Setelah itu, setiap push ke `main` (atau `master`) menjalankan `.github/workflows/pages.yml`, yang:

1. memasang dependensi uji Python dan Chromium;
2. menjalankan `tests/test_html_dashboard.py` (angka dashboard dibanding hasil CSV, kedua bahasa, mobile);
3. menjalankan `tests/check_site.py`, yang merakit `_site/` dan memeriksa setiap tautan dan aset dengan situs
   disajikan di bawah `/<repository>/`, persis seperti GitHub Pages menyajikan situs proyek;
4. men-deploy `_site/`.

Workflow tidak menjalankan R. Knit `Columbus_Spatial_Analysis.Rmd` di lokal, lalu commit `reports/`,
`dashboard_html/index.html`, dan `output/` sebelum push.

## Paket R (renv)

`renv.lock` mencatat versi R (4.3.3) dan versi persis dari 75 paket (12 yang dipakai langsung beserta
dependensinya) yang menghasilkan hasil yang di-commit. Untuk memasang versi tersebut ke library proyek:

```r
install.packages("renv")
renv::restore()
```

`renv::restore()` bertanya dulu sebelum mengubah apa pun. Proyek ini tidak mengaktifkan renv secara otomatis,
sehingga knit dengan library biasa tetap berjalan; jalankan `renv::restore()` bila ingin memakai versi yang dikunci.
Pada R yang lebih baru, atau pada Windows tanpa binary yang cocok, beberapa paket (misalnya `sf`, `s2`, `units`)
dibangun dari source dan memerlukan Rtools (Windows) atau GDAL, GEOS, PROJ, dan UDUNITS (Linux, macOS).

## Pengujian

```bash
Rscript tests/validate_outputs.R                       # tabel, JSON, RDS, gambar, dan laporan
Rscript tests/check_reproducibility.R <run_a> <run_b>  # dua knit independen harus identik byte per byte
python -m pip install -r requirements-test.txt
python -m playwright install chromium
python tests/test_html_dashboard.py . tests/screenshots # dashboard dibanding hasil CSV
python tests/check_site.py                             # tautan dan aset situs di bawah subpath repositori
```

Atur `CHROME_PATH` untuk memakai binary Chrome tertentu pada uji browser, dan `SITE_SUBPATH` untuk menguji
nama repositori selain `spatial-weights-critique`.
