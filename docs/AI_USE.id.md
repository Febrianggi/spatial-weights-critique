# Pernyataan penggunaan AI

[English](AI_USE.en.md)

Proyek ini memakai tiga alat bantu AI. Seluruh keputusan metodologis, interpretasi, dan isi naskah menjadi tanggung jawab penulis.

| Alat | Peran |
|---|---|
| Codex (OpenAI) | Alat bantu brainstorming selama penelitian |
| Claude (Anthropic) | Mengeksekusi penyusunan kode: analisis, simulasi, laporan, dan dashboard |
| Antigravity (Google) | Mengaudit hasil Claude, meminta revisi, dan memberikan saran terbaik kepada tim |

## Cara keluaran diverifikasi

| Pemeriksaan | Lokasi | Hasil |
|---|---|---|
| Moran's I dan Geary's C dihitung ulang dengan aljabar matriks dan dibandingkan dengan `spdep` pada 32 matriks | `output/csv/05b_audit_metodologi.csv` | Selisih maksimum 1,11e-16 (I) dan 2,22e-16 (C) |
| Permutation test independen (seed berbeda, tanpa `spdep`) dibandingkan dengan galat Monte Carlo | `output/csv/05c_audit_permutasi_independen.csv` | Selisih berada dalam galat Monte Carlo |
| Kode simulasi tervektorisasi dibandingkan dengan `spdep`, invariansi label, rewiring, diagonal, simetrisasi, skala, SD analitik (uji U1 sampai U7) | `analysis/simulation.Rmd`, `output/simulasi/simulasi_crime.json` (`tests`) | Semua lolos atau berperilaku sesuai rumus |
| Analytic test dibandingkan dengan permutation test pada 300 null replications untuk empat matriks | `output/simulasi/S04_analitik_vs_permutasi.csv` | Test size 0,033 sampai 0,080; nilai tertinggi (0,080, Geary's C pada k = 4 · W di kedua uji) berasal dari 24 penolakan dari 300, sehingga pemeriksaan ini bersifat indikatif |
| Kelengkapan dan konsistensi tabel, JSON, RDS, gambar, dan laporan | `Rscript tests/validate_outputs.R` | 108 pemeriksaan lolos |
| Dua knit independen identik byte per byte | `Rscript tests/check_reproducibility.R <run_a> <run_b>` | Dijalankan sebelum setiap rilis |
| Nilai dashboard dibanding berkas CSV, kedua bahasa, keyboard, mobile | `python tests/test_html_dashboard.py . <dir>` | Dijalankan sebelum setiap rilis |
| Setiap angka dalam naskah dan slide dicocokkan dengan keluaran CSV dan JSON | Pemeriksaan manual | Dilakukan untuk naskah dan slide revisi |

## Log

Entri bertanggal yang tercatat dalam riwayat proyek:

| Tanggal | Pekerjaan | Alat |
|---|---|---|
| 21 November 2026 | Perbaikan CI dashboard: handler klik matriks yang disarankan dan uji animasi baris | Claude |
| 2 Desember 2026 | Pembersihan khusus CRIME pada pipeline, keluaran, laporan, dashboard, dan dokumentasi | Antigravity |
| 4 Desember 2026 | Tabel lokasi cluster (`analysis/lisa_context.R`), lisensi data dan pernyataan AI di README, naskah dan slide dicek terhadap keluaran | Claude |
| 4 Desember 2026 | Istilah teknis berbahasa Inggris di teks Indonesia (dashboard, laporan, README, changelog), panel glosarium, kamus data, dan referensi di dashboard, pasangan dokumen EN/ID, slide EN/ID dengan tautan ke repositori | Claude |
