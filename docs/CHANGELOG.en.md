# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## `5a856ed` · 2026-12-04 — Add regret view with Moran and Geary switches to simulation heatmap and thicken best-matrix outline

- **Summary:** Added Index (Moran's I / Geary's C) and Show (Power / Regret) toggles with a Max (20 scenarios) column to the simulation heatmap, thickened the best-matrix border to 4 px, updated `dashboard_html/template.html` and `index.html`, expanded `tests/test_html_dashboard.py` (+192 checks, 650 total), and updated both changelogs.
- **Changed files (5):**
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `M` `docs/CHANGELOG.en.md`
  - `M` `docs/CHANGELOG.id.md`
  - `M` `tests/test_html_dashboard.py`

## `92e8de0` · 2026-12-04 — Let table simulation columns switch between Moran's I and Geary's C

- **Summary:** Added a simulation-columns toggle (Moran's I / Geary's C) to the 32-matrix table while preserving active sorting and full CSV downloads, updated `dashboard_html/template.html` and `index.html`, expanded `tests/test_html_dashboard.py` (+32 checks, 458 total), and updated both changelogs.
- **Changed files (5):**
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `M` `docs/CHANGELOG.en.md`
  - `M` `docs/CHANGELOG.id.md`
  - `M` `tests/test_html_dashboard.py`

## `808bbb5` · 2026-12-04 — Add bilingual data dictionary CSV and link from READMEs and dashboard

- **Summary:** Added `data/geoda_sal/data_dictionary.csv` (22 rows covering 20 variables, shapefile, and GAL file) and linked it from `dashboard_html/template.html`, `dashboard_html/index.html`, `README.md`, `README.id.md`, `data/geoda_sal/README*.md`, and both changelogs.
- **Changed files (9):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `M` `data/geoda_sal/README.id.md`
  - `M` `data/geoda_sal/README.md`
  - `A` `data/geoda_sal/data_dictionary.csv`
  - `M` `docs/CHANGELOG.en.md`
  - `M` `docs/CHANGELOG.id.md`

## `853b21d` · 2026-12-04 — Style slide links in black and list dashboard and repository URLs

- **Summary:** Styled all links in `slides/Columbus_Spatial_Weights.en.pptx` and `.id.pptx` in black with underline, added direct dashboard and repository URLs on the Sources slide, and updated both changelogs.
- **Changed files (4):**
  - `M` `docs/CHANGELOG.en.md`
  - `M` `docs/CHANGELOG.id.md`
  - `M` `slides/Columbus_Spatial_Weights.en.pptx`
  - `M` `slides/Columbus_Spatial_Weights.id.pptx`

## `46be463` · 2026-12-04 — Move language switch to sticky tab bar, add reveal motion and matrix links, and expand slides

- **Summary:** Placed the EN/ID switch inside the sticky tab bar (`?lang=` + `&w=` state in URL), added reveal motion with reduced-motion support in `dashboard_html/`, added two simulation slides (16 slides total) in `.pptx`, and updated READMEs and changelogs.
- **Changed files (9):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `M` `docs/CHANGELOG.en.md`
  - `M` `docs/CHANGELOG.id.md`
  - `M` `slides/Columbus_Spatial_Weights.en.pptx`
  - `M` `slides/Columbus_Spatial_Weights.id.pptx`
  - `M` `tests/test_html_dashboard.py`

## `628b41e` · 2026-12-04 — Standardize English technical terms in Indonesian text, add reference panels, bilingual docs and slides

- **Summary:** Aligned Indonesian dashboard, report (`Columbus_Spatial_Analysis.Rmd`, `analysis/report_helpers.R`, knitted HTML), and documentation to standard English technical terms; added collapsible Glossary, Data dictionary, and References panels; added bilingual doc pairs (`docs/AI_USE.*.md`, `docs/DEPLOYMENT.*.md`, `docs/CHANGELOG.en.md`, `data/geoda_sal/README.id.md`) and bilingual `.pptx` slides; updated `tests/test_html_dashboard.py`.
- **Changed files (18):**
  - `M` `Columbus_Spatial_Analysis.Rmd`
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `analysis/report_helpers.R`
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `A` `data/geoda_sal/README.id.md`
  - `M` `data/geoda_sal/README.md`
  - `R` `docs/AI_USE.md` -> `docs/AI_USE.en.md`
  - `A` `docs/AI_USE.id.md`
  - `A` `docs/CHANGELOG.en.md`
  - `M` `docs/CHANGELOG.id.md`
  - `R` `docs/DEPLOYMENT.md` -> `docs/DEPLOYMENT.en.md`
  - `A` `docs/DEPLOYMENT.id.md`
  - `M` `reports/Columbus_Spatial_Analysis.html`
  - `A` `slides/Columbus_Spatial_Weights.en.pptx`
  - `A` `slides/Columbus_Spatial_Weights.id.pptx`
  - `M` `tests/test_html_dashboard.py`

## `253dadf` · 2026-12-04 — Standardize English simulation terms in Indonesian dashboard

- **Summary:** Updated Indonesian labels in `dashboard_html/template.html`, `dashboard_html/index.html`, `README.id.md`, and `docs/CHANGELOG.id.md` to use standardized simulation terms (`maximum regret`, `power`, `test size`, `Robust`, `Intermediate`, `Sensitive`).
- **Changed files (4):**
  - `M` `README.id.md`
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `M` `docs/CHANGELOG.id.md`

## `d2cc4c5` · 2026-12-04 — Add High-High cluster location context table, data licence details, and AI use statement

- **Summary:** Added `analysis/lisa_context.R` generating `output/csv/27_konteks_wilayah_hh.csv`, added `docs/AI_USE.md`, documented cluster location findings and data licence terms in both READMEs, and updated `docs/CHANGELOG.id.md`.
- **Changed files (6):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `A` `analysis/lisa_context.R`
  - `A` `docs/AI_USE.md`
  - `M` `docs/CHANGELOG.id.md`
  - `A` `output/csv/27_konteks_wilayah_hh.csv`

## `ecbcfd0` · 2026-12-02 — Restrict full analysis, outputs, report, dashboard, and docs to CRIME variable only

- **Summary:** Scoped `analysis/core.Rmd`, generated CSV/PNG/JSON/RDS outputs, `Columbus_Spatial_Analysis.Rmd`, knitted report HTML, dashboard HTML/template, READMEs, changelog, and validation tests (`tests/validate_outputs.R`) exclusively to `CRIME` while keeping raw `data/geoda_sal/` files unchanged.
<details>
<summary>Changed files (78)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd`
- `M` `README.id.md`
- `M` `README.md`
- `M` `analysis/core.Rmd`
- `M` `analysis/simulation.Rmd`
- `M` `dashboard_html/index.html`
- `M` `dashboard_html/template.html`
- `M` `docs/CHANGELOG.id.md`
- `M` `output/csv/01_validasi_data.csv`
- `M` `output/csv/01b_kesetaraan_geoda_spdata.csv`
- `M` `output/csv/03_statistik_deskriptif.csv`
- `M` `output/csv/04c_moran_geary_kontiguitas_anselin.csv`
- `M` `output/csv/04d_uji_satuan_dan_centroid.csv`
- `M` `output/csv/04e_knn_centroid_vs_titik_anselin.csv`
- `M` `output/csv/05_global_moran_geary_semua_spesifikasi.csv`
- `M` `output/csv/05b_audit_metodologi.csv`
- `M` `output/csv/05c_audit_permutasi_independen.csv`
- `M` `output/csv/05d_risiko_specification_searching.csv`
- `M` `output/csv/06_sensitivitas_numerik.csv`
- `M` `output/csv/07_sensitivitas_inferensial.csv`
- `M` `output/csv/07b_sensitivitas_per_keluarga.csv`
- `M` `output/csv/08b_kemiringan_respons_k_dan_jarak.csv`
- `M` `output/csv/09_efek_standardisasi_pasangan.csv`
- `M` `output/csv/10_efek_standardisasi_ringkasan.csv`
- `M` `output/csv/10b_efek_standardisasi_vs_keragaman_tetangga.csv`
- `M` `output/csv/11_kesepakatan_moran_geary.csv`
- `M` `output/csv/12_kesepakatan_ringkasan.csv`
- `M` `output/csv/13_jackknife_detail.csv`
- `M` `output/csv/14_jackknife_ringkasan.csv`
- `M` `output/csv/15_transformasi_peringkat_detail.csv`
- `M` `output/csv/16_transformasi_peringkat_ringkasan.csv`
- `M` `output/csv/17_perbandingan_sensitivitas_moran_geary.csv`
- `M` `output/csv/18_perbandingan_sensitivitas_hitungan.csv`
- `M` `output/csv/19_lisa_semua_spesifikasi.csv`
- `M` `output/csv/19b_audit_lisa.csv`
- `M` `output/csv/19c_audit_lisa_detail.csv`
- `M` `output/csv/19f_lisa_permutasi_v1_vs_v2.csv`
- `M` `output/csv/20_lisa_ringkasan_per_spesifikasi.csv`
- `M` `output/csv/20b_sensitivitas_lokal.csv`
- `M` `output/csv/21_lisa_stabilitas_per_wilayah.csv`
- `M` `output/csv/22_local_geary_dan_gistar_queen.csv`
- `M` `output/csv/23_perbandingan_lisa_gistar_localgeary.csv`
- `M` `output/csv/24_konsistensi_global_lokal.csv`
- `M` `output/csv/25_konsistensi_global_lokal_ringkasan.csv`
- `D` `output/csv/26_dekomposisi_kontribusi_outlier.csv`
- `M` `output/json/columbus_results.json`
- `D` `output/png/01_choropleth_6_variabel.png`
- `A` `output/png/01_choropleth_crime.png`
- `D` `output/png/02_histogram_6_variabel.png`
- `A` `output/png/02_histogram_crime.png`
- `M` `output/png/03_graf_ketetanggaan.png`
- `M` `output/png/04_kepadatan_ketetanggaan.png`
- `M` `output/png/05_matriks_bobot_heatmap.png`
- `M` `output/png/06_global_z_semua_spesifikasi.png`
- `M` `output/png/07_kurva_sensitivitas_z.png`
- `M` `output/png/08_kurva_sensitivitas_ukuran_efek.png`
- `M` `output/png/09_agreement_heatmap.png`
- `M` `output/png/10_scatter_z_moran_vs_geary.png`
- `M` `output/png/11_jackknife_influence.png`
- `M` `output/png/12_perbandingan_sensitivitas_moran_geary.png`
- `M` `output/png/13_lisa_cluster_map_acuan_fdr.png`
- `M` `output/png/14_lisa_cluster_map_acuan_pmentah.png`
- `M` `output/png/15_lisa_significance_map_acuan.png`
- `M` `output/png/16_lisa_stabilitas_vs_acuan.png`
- `M` `output/png/17_lisa_kelas_per_wilayah_CRIME.png`
- `M` `output/png/18_getis_ord_gistar_queen.png`
- `M` `output/png/19_local_geary_queen.png`
- `M` `output/png/20_moran_scatterplot_acuan.png`
- `M` `output/rds/columbus_results.rds`
- `M` `output/rds/simulasi_crime.rds`
- `M` `output/rds/weights_listw.rds`
- `M` `output/simulasi/S02_hasil_simulasi_lengkap.csv`
- `M` `output/simulasi/S05_ukuran_uji.png`
- `M` `output/simulasi/S07_daya_tingkat050.png`
- `M` `output/simulasi/S08_kurva_daya.png`
- `M` `output/simulasi/simulasi_crime.json`
- `M` `reports/Columbus_Spatial_Analysis.html`
- `M` `tests/validate_outputs.R`

</details>

## `2d1e908` · 2026-11-30 — Clean unused CSS/JS/R code, translate internal comments to English, and sync dashboard/report assets

- **Summary:** Removed unused CSS, JS, and R code, translated internal R comments to English across `analysis/`, `Columbus_Spatial_Analysis.Rmd`, `dashboard_html/`, `report_assets/`, and `tests/`, and updated `docs/DEPLOYMENT.md` and `README*.md`.
- **Changed files (12):**
  - `M` `Columbus_Spatial_Analysis.Rmd`
  - `M` `analysis/core.Rmd`
  - `M` `analysis/report_helpers.R`
  - `M` `analysis/simulation.Rmd`
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `M` `docs/DEPLOYMENT.md`
  - `M` `report_assets/report.css`
  - `M` `reports/Columbus_Spatial_Analysis.html`
  - `M` `tests/check_reproducibility.R`
  - `M` `tests/test_html_dashboard.py`
  - `M` `tests/validate_outputs.R`

## `750b864` · 2026-11-26 — Expand dashboard tab guide and add local server instructions to README

- **Summary:** Added detailed per-tab reading guidance and local HTTP server reproduction steps to `README.md` and `README.id.md`.
- **Changed files (2):**
  - `M` `README.id.md`
  - `M` `README.md`

## `70b57eb` · 2026-11-21 — Fix duplicate click handler on recommended-matrix button and settle animations in tests

- **Summary:** Removed a duplicate click event listener on the recommended-matrix button in `dashboard_html/template.html` and `dashboard_html/index.html`, and ensured animations settle properly in `tests/test_html_dashboard.py`.
- **Changed files (3):**
  - `M` `dashboard_html/index.html`
  - `M` `dashboard_html/template.html`
  - `M` `tests/test_html_dashboard.py`

## `60e5c78` · 2026-11-21 — Redesign dashboard and report with cover illustration and statistical-archive theme

- **Summary:** Applied the cover illustration (`assets/cover/`), statistical-archive typography (`assets/fonts/`, `analysis/style.R`), updated `analysis/` scripts, regenerated PNGs, report (`reports/Columbus_Spatial_Analysis.html`), landing page (`index.html`), dashboard (`dashboard_html/`), tests, and documentation.
<details>
<summary>Changed files (46)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd`
- `M` `README.id.md`
- `M` `README.md`
- `M` `analysis/core.Rmd`
- `M` `analysis/report_helpers.R`
- `M` `analysis/simulation.Rmd`
- `A` `analysis/style.R`
- `A` `assets/cover/rumah-dan-kendaraan-1200.webp`
- `A` `assets/cover/rumah-dan-kendaraan-800.webp`
- `A` `assets/fonts/OFL-SourceSerif4.txt`
- `A` `assets/fonts/source-serif-4-latin-600-normal.woff2`
- `M` `dashboard_html/index.html`
- `M` `dashboard_html/template.html`
- `M` `docs/CHANGELOG.id.md`
- `M` `index.html`
- `M` `output/json/columbus_results.json`
- `M` `output/png/01_choropleth_6_variabel.png`
- `M` `output/png/02_histogram_6_variabel.png`
- `M` `output/png/03_graf_ketetanggaan.png`
- `M` `output/png/04_kepadatan_ketetanggaan.png`
- `M` `output/png/05_matriks_bobot_heatmap.png`
- `M` `output/png/06_global_z_semua_spesifikasi.png`
- `M` `output/png/07_kurva_sensitivitas_z.png`
- `M` `output/png/08_kurva_sensitivitas_ukuran_efek.png`
- `M` `output/png/09_agreement_heatmap.png`
- `M` `output/png/10_scatter_z_moran_vs_geary.png`
- `M` `output/png/11_jackknife_influence.png`
- `M` `output/png/12_perbandingan_sensitivitas_moran_geary.png`
- `M` `output/png/13_lisa_cluster_map_acuan_fdr.png`
- `M` `output/png/14_lisa_cluster_map_acuan_pmentah.png`
- `M` `output/png/15_lisa_significance_map_acuan.png`
- `M` `output/png/16_lisa_stabilitas_vs_acuan.png`
- `M` `output/png/17_lisa_kelas_per_wilayah_CRIME.png`
- `M` `output/png/18_getis_ord_gistar_queen.png`
- `M` `output/png/19_local_geary_queen.png`
- `M` `output/png/20_moran_scatterplot_acuan.png`
- `M` `output/rds/columbus_results.rds`
- `M` `output/simulasi/S05_ukuran_uji.png`
- `M` `output/simulasi/S07_daya_tingkat050.png`
- `M` `output/simulasi/S08_kurva_daya.png`
- `M` `report_assets/report.css`
- `M` `report_assets/report.js`
- `M` `report_assets/template.html`
- `M` `reports/Columbus_Spatial_Analysis.html`
- `M` `tests/check_site.py`
- `M` `tests/test_html_dashboard.py`

</details>

## `4dd6488` · 2026-11-21 — Update bilingual README links and descriptions

- **Summary:** Updated project links and summary lines in `README.md` and `README.id.md`.
- **Changed files (2):**
  - `M` `README.id.md`
  - `M` `README.md`

## `b41d14b` · 2026-11-18 — Initial upload of Columbus spatial weights sensitivity critique, report, simulation, and dashboard

- **Summary:** Uploaded the complete R Markdown analysis (`Columbus_Spatial_Analysis.Rmd`, `analysis/`), GeoDa/SAL Columbus dataset (`data/geoda_sal/`), generated CSV/PNG/JSON/RDS outputs and simulation tables (`output/`), knitted bilingual HTML report (`reports/`), landing page (`index.html`), bilingual dashboard (`dashboard_html/`), GitHub Pages workflow (`.github/workflows/pages.yml`), `renv.lock`, docs, and automated test suite (`tests/`).
<details>
<summary>Changed files (112)</summary>

- `A` `.github/workflows/pages.yml`
- `A` `.gitignore`
- `A` `Columbus_Spatial_Analysis.Rmd`
- `A` `README.id.md`
- `A` `README.md`
- `A` `analysis/core.Rmd`
- `A` `analysis/report_helpers.R`
- `A` `analysis/simulation.Rmd`
- `A` `assets/fonts/OFL-Inter.txt`
- `A` `assets/fonts/inter-latin-400-normal.woff2`
- `A` `assets/fonts/inter-latin-500-normal.woff2`
- `A` `assets/fonts/inter-latin-600-normal.woff2`
- `A` `assets/fonts/inter-latin-700-normal.woff2`
- `A` `dashboard_html/index.html`
- `A` `dashboard_html/template.html`
- `A` `data/geoda_sal/README.md`
- `A` `data/geoda_sal/columbus.dbf`
- `A` `data/geoda_sal/columbus.gal`
- `A` `data/geoda_sal/columbus.html`
- `A` `data/geoda_sal/columbus.shp`
- `A` `data/geoda_sal/columbus.shx`
- `A` `docs/CHANGELOG.id.md`
- `A` `docs/DEPLOYMENT.md`
- `A` `index.html`
- `A` `output/csv/01_validasi_data.csv`
- `A` `output/csv/01b_kesetaraan_geoda_spdata.csv`
- `A` `output/csv/02_cek_skala_koordinat.csv`
- `A` `output/csv/03_statistik_deskriptif.csv`
- `A` `output/csv/04_matriks_bobot_ringkasan.csv`
- `A` `output/csv/04b_validasi_kontiguitas.csv`
- `A` `output/csv/04c_moran_geary_kontiguitas_anselin.csv`
- `A` `output/csv/04d_uji_satuan_dan_centroid.csv`
- `A` `output/csv/04e_knn_centroid_vs_titik_anselin.csv`
- `A` `output/csv/05_global_moran_geary_semua_spesifikasi.csv`
- `A` `output/csv/05b_audit_metodologi.csv`
- `A` `output/csv/05c_audit_permutasi_independen.csv`
- `A` `output/csv/05d_risiko_specification_searching.csv`
- `A` `output/csv/06_sensitivitas_numerik.csv`
- `A` `output/csv/07_sensitivitas_inferensial.csv`
- `A` `output/csv/07b_sensitivitas_per_keluarga.csv`
- `A` `output/csv/08b_kemiringan_respons_k_dan_jarak.csv`
- `A` `output/csv/09_efek_standardisasi_pasangan.csv`
- `A` `output/csv/10_efek_standardisasi_ringkasan.csv`
- `A` `output/csv/10b_efek_standardisasi_vs_keragaman_tetangga.csv`
- `A` `output/csv/11_kesepakatan_moran_geary.csv`
- `A` `output/csv/12_kesepakatan_ringkasan.csv`
- `A` `output/csv/13_jackknife_detail.csv`
- `A` `output/csv/14_jackknife_ringkasan.csv`
- `A` `output/csv/15_transformasi_peringkat_detail.csv`
- `A` `output/csv/16_transformasi_peringkat_ringkasan.csv`
- `A` `output/csv/17_perbandingan_sensitivitas_moran_geary.csv`
- `A` `output/csv/18_perbandingan_sensitivitas_hitungan.csv`
- `A` `output/csv/19_lisa_semua_spesifikasi.csv`
- `A` `output/csv/19b_audit_lisa.csv`
- `A` `output/csv/19c_audit_lisa_detail.csv`
- `A` `output/csv/19d_crime_global_vs_fdr.csv`
- `A` `output/csv/19e_crime_lisa_queenW_urut_p.csv`
- `A` `output/csv/19f_lisa_permutasi_v1_vs_v2.csv`
- `A` `output/csv/20_lisa_ringkasan_per_spesifikasi.csv`
- `A` `output/csv/20b_sensitivitas_lokal.csv`
- `A` `output/csv/21_lisa_stabilitas_per_wilayah.csv`
- `A` `output/csv/22_local_geary_dan_gistar_queen.csv`
- `A` `output/csv/23_perbandingan_lisa_gistar_localgeary.csv`
- `A` `output/csv/24_konsistensi_global_lokal.csv`
- `A` `output/csv/25_konsistensi_global_lokal_ringkasan.csv`
- `A` `output/csv/26_dekomposisi_kontribusi_outlier.csv`
- `A` `output/json/columbus_results.json`
- `A` `output/png/01_choropleth_6_variabel.png`
- `A` `output/png/02_histogram_6_variabel.png`
- `A` `output/png/03_graf_ketetanggaan.png`
- `A` `output/png/04_kepadatan_ketetanggaan.png`
- `A` `output/png/05_matriks_bobot_heatmap.png`
- `A` `output/png/06_global_z_semua_spesifikasi.png`
- `A` `output/png/07_kurva_sensitivitas_z.png`
- `A` `output/png/08_kurva_sensitivitas_ukuran_efek.png`
- `A` `output/png/09_agreement_heatmap.png`
- `A` `output/png/10_scatter_z_moran_vs_geary.png`
- `A` `output/png/11_jackknife_influence.png`
- `A` `output/png/12_perbandingan_sensitivitas_moran_geary.png`
- `A` `output/png/13_lisa_cluster_map_acuan_fdr.png`
- `A` `output/png/14_lisa_cluster_map_acuan_pmentah.png`
- `A` `output/png/15_lisa_significance_map_acuan.png`
- `A` `output/png/16_lisa_stabilitas_vs_acuan.png`
- `A` `output/png/17_lisa_kelas_per_wilayah_CRIME.png`
- `A` `output/png/18_getis_ord_gistar_queen.png`
- `A` `output/png/19_local_geary_queen.png`
- `A` `output/png/20_moran_scatterplot_acuan.png`
- `A` `output/rds/columbus_results.rds`
- `A` `output/rds/simulasi_crime.rds`
- `A` `output/rds/weights_listw.rds`
- `A` `output/simulasi/S01_uji_komputasi.csv`
- `A` `output/simulasi/S02_hasil_simulasi_lengkap.csv`
- `A` `output/simulasi/S02a_kalibrasi_kekuatan.csv`
- `A` `output/simulasi/S02b_grid_kalibrasi.csv`
- `A` `output/simulasi/S03_uji_komputasi_simulasi.csv`
- `A` `output/simulasi/S04_analitik_vs_permutasi.csv`
- `A` `output/simulasi/S05_ukuran_uji.png`
- `A` `output/simulasi/S06_kriteria_per_matriks.csv`
- `A` `output/simulasi/S07_daya_tingkat050.png`
- `A` `output/simulasi/S08_kurva_daya.png`
- `A` `output/simulasi/S09_kepekaan_aturan.csv`
- `A` `output/simulasi/simulasi_crime.json`
- `A` `renv.lock`
- `A` `report_assets/report.css`
- `A` `report_assets/report.js`
- `A` `report_assets/template.html`
- `A` `reports/Columbus_Spatial_Analysis.html`
- `A` `requirements-test.txt`
- `A` `tests/check_reproducibility.R`
- `A` `tests/check_site.py`
- `A` `tests/test_html_dashboard.py`
- `A` `tests/validate_outputs.R`

</details>
