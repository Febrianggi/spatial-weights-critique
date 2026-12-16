# When the Definition of Neighbours Changes Spatial Reality

**A critique of Moran's I, Geary's C and LISA through weights-matrix sensitivity, using the Columbus (Ohio, 1980) crime data.**

[Bahasa Indonesia](docs/README.id.md)

## Why this project exists

Moran's I, Geary's C and LISA are easy to misuse. A spatial weights matrix is often picked after the results are seen, and the most significant or tidiest version gets reported. Yet both statistics are functions of two objects, the data *and* the weights matrix *W*. Change *W* and the "spatial reality" you report can change with it, even though the data stay exactly the same.

This project measures how far the results move when only the definition of neighbours changes. The goal is simple: method and matrix choices should rest on a substantive reason and come with a sensitivity check, not on which output looks best.

## Key findings (CRIME)

| Finding | Evidence |
|---|---|
| Local cluster maps can be cherry-picked | Neighbourhoods with significant local Moran statistics after 5% FDR correction range from **0 to 30** across 32 matrices. Each matrix has its own family of 49 tests. The correction does not cover selection across matrices. Queen · W was specified in advance (High-High and Low-Low clusters plus High-Low and Low-High outliers; High-High alone **0 to 22**); the Queen · W reference gives **4**, all High-High |
| Effect size depends heavily on *W* | Moran's I ranges from **0.153 to 0.607** for the same data (Geary's C: 0.325 to 0.846) |
| The direction is stable | CRIME is significantly clustered under all 32 matrices; no matrix flips the sign |
| The stable clusters sit in the urban core | The four Queen · W High-High neighbourhoods (POLYID 16, 24, 25, 29) are all in the core (CP = 1), 0.42 to 1.10 map units from the CBD against a median of 2.67; 16, 24 and 29 stay High-High under **26 of 32** matrices |
| Some matrices are far more robust | In a simulation with 5 known spatial patterns, **1/d · W** loses at most 12 percentage points of power against the best matrix for each pattern; **k = 2** and wide distance bands lose up to 39 |

**Recommendation.** With no prior information about the spatial process, use **1/d · W** (row-standardized inverse distance) for Moran's I and report other reasonable matrices as a sensitivity check. Queen · W remains reasonable when interaction is expected across shared borders. For Geary's C, k = 6 has the smallest maximum regret (0.097). Treat neighbourhoods that are High-High under most matrices as priorities and those that appear only under wide distance bands as areas to monitor. This describes where crime rates cluster, not why.

## Report

`reports/Columbus_Spatial_Analysis.html` is what you get when you knit the Rmd. It is a single self-contained page (no internet needed) that follows **CRIME only**, in English and Bahasa Indonesia: switch with the EN / ID buttons at the top, or open `Columbus_Spatial_Analysis.html?lang=id`. It walks through the critique in eleven chapters:

1. Why the report exists, and what a good-looking result does not prove
2. The data
3. The 32 neighbour definitions, with neighbour-graph maps
4. Global Moran's I and Geary's C under all 32 matrices, and what a specification search could pick
5. Moran versus Geary
6. The influence of one neighbourhood (jackknife, rank transform)
7. Local clusters (LISA, Gi*, Local Geary) under several matrices
8. The robustness simulation and the answer to the revision: robust, sensitive and recommended matrices
9. What to do instead
10. Limits
11. How to reproduce, references and the R session

## How to read the dashboard

Open `dashboard_html/index.html` (or serve the repository root locally; see **How to run locally and reproduce** below). English is the default; use the **EN / ID** switch at the right end of the tab bar (it stays in view while scrolling; on phones it floats at the bottom right) or append `?lang=id` to switch to Bahasa Indonesia. A single weights-matrix selector in the toolbar updates every analytical view simultaneously (it hides automatically on **Methods**). The page address keeps the chosen matrix (for example `?lang=en&w=knn6_B#simulation`), so a copied link reopens the same view. The **Methods** tab holds the **Glossary of terms**, **Data dictionary**, and **References** panels.

| Tab | What it shows | How to use it |
|---|---|---|
| **LISA comparison** | Side-by-side Columbus CRIME cluster map comparing the reference **Queen · W** matrix against your selected matrix | Switch matrices in the toolbar to see neighbourhoods change cluster class live (hover or click any neighbourhood to inspect its local Moran statistic across both maps). |
| **Local maps** | Local spatial indicators for the selected matrix: LISA, Local Geary, and Getis-Ord Gi* | Compare which neighbourhoods remain significant hotspots after 5% Benjamini-Hochberg FDR correction across local methods. |
| **Matrix results** | Global Moran's I, Geary's C, 9,999-permutation p-values, z-scores, and effect sizes for the active matrix | Check whether the chosen matrix shifts the magnitude of spatial autocorrelation even when direction stays positive. |
| **Sensitivity** | Sensitivity curves across all 32 weights matrices | Spot how far Moran's I (`0.153` to `0.607`) and Geary's C (`0.325` to `0.846`) move as neighbour definitions change. |
| **Simulation** | Robustness simulation across 5 known spatial patterns (1.6 million tests) | Compare robust vs sensitive matrices (such as **1/d · W** vs **k = 2** and wide distance bands) and power by pattern. |
| **Methods** | Diagonal vs placement computational checks and design summary | Verify why the matrix diagonal must stay zero and why neighbour identity (not label order) drives the statistics. |
| **Tables & downloads** | Sortable 32-matrix comparison table with the selected matrix pinned at the top | Sort by any column to compare matrices directly, or click **Download comparison table (CSV)** to export the full table. |

## Repository structure

| Path | Contents |
|---|---|
| `Columbus_Spatial_Analysis.Rmd` | The file to knit. Runs everything below and writes the bilingual CRIME report |
| `analysis/core.Rmd` | All computations for CRIME × 32 matrices; writes `output/` and the dashboard |
| `analysis/simulation.Rmd` | Robustness simulation for CRIME; writes `output/simulasi/` |
| `analysis/report_helpers.R` | Formatting, bilingual tables, figures and maps for the report (no statistics) |
| `report_assets/` | Page template, CSS and script of the report |
| `reports/Columbus_Spatial_Analysis.html` | Knitted report, self-contained, English and Bahasa Indonesia |
| `dashboard_html/index.html` | Bilingual dashboard with all results embedded |
| `dashboard_html/template.html` | Dashboard template; the Rmd fills it to produce `index.html` |
| `data/geoda_sal/` | Columbus data (GeoDa/SAL distribution): shapefile, `columbus.gal`, metadata |
| `analysis/lisa_context.R` | Location context of the High-High clusters (core/periphery, distance to the CBD, matrices per neighbourhood); writes `output/csv/27_konteks_wilayah_hh.csv` |
| `output/csv/` | 42 CRIME result tables (data checks, global tests, sensitivity, LISA, jackknife, …) |
| `output/simulasi/` | Simulation results: criteria per matrix, power, calibration, computational tests, figures |
| `output/png/`, `output/json/`, `output/rds/` | Figures, JSON for the dashboard, R objects (results and 32 `listw` objects) |
| `analysis/style.R` | Shared archive palette and ggplot theme: one colour per class in every figure, map and the dashboard |
| `assets/fonts/` | Inter and Source Serif 4 (SIL Open Font License, included) |
| `assets/cover/` | Cover illustration (house and sedan) used on the landing page and the report |
| `tests/` | Output validation, reproducibility check, dashboard browser test |
| [`docs/CHANGELOG.en.md`](docs/CHANGELOG.en.md) ([Bahasa Indonesia](docs/CHANGELOG.id.md)) | Change log (English, Bahasa Indonesia) |
| [`LICENSE`](LICENSE) | MIT License for the code |
| [`docs/DEPLOYMENT.en.md`](docs/DEPLOYMENT.en.md) ([Bahasa Indonesia](docs/DEPLOYMENT.id.md)) | Publishing, R packages, and tests |
| [`docs/AI_USE.en.md`](docs/AI_USE.en.md) ([Bahasa Indonesia](docs/AI_USE.id.md)) | AI use statement and verification log |
| [`slides/Columbus_Spatial_Weights.en.pptx`](slides/Columbus_Spatial_Weights.en.pptx) ([Bahasa Indonesia](slides/Columbus_Spatial_Weights.id.pptx)) | Presentation slides (English, Bahasa Indonesia), with links to the files in this repository |

## Methods in brief

- **Data:** 49 Columbus neighbourhoods, 1980 (Anselin, 1988). The entire pipeline (tables, figures, dashboard, report, and simulation) analyzes **CRIME** only (residential burglaries and vehicle thefts per 1,000 households), while preserving the unmodified GeoDa/SAL source dataset in `data/geoda_sal/`.
- **32 weights matrices:** Queen and Rook contiguity; k-nearest neighbours (k = 2, 3, 4, 5, 6, 8); six distance bands; inverse distance 1/d and 1/d². Each in binary or raw form and row-standardized.
- **Global tests:** Moran's I and Geary's C with 9,999 permutations, two-sided p-values with Monte Carlo confidence intervals, oriented z-scores and effect sizes.
- **Local tests:** LISA with conditional permutation without replacement (Anselin, 1995) and Benjamini–Hochberg FDR correction; Local Geary and Getis–Ord Gi* as support.
- **Robustness simulation:** the real CRIME values are rearranged on the map following five known processes (SAR on Queen, k = 4 and a distance band; a geostatistical process; a radial trend). Pattern strength is calibrated so that the best matrix reaches the same power for every process. 25,000 datasets × 32 matrices × 2 global indices (Moran’s I and Geary’s C) = 1.6 million tests. Criteria (test size, mean power, maximum regret, worst-case power, Moran–Geary agreement) and class thresholds were fixed before running the simulation.
- **Diagonal vs placement:** computational tests show the results depend on *which* regions are neighbours, not on region labels; the diagonal must be zero (a non-zero diagonal inflates Moran's I).

## How to run locally and reproduce

### 1. Open the site, dashboard, and report locally

Serve the repository root over HTTP so links between the landing page, dashboard, and report work as published:

```bash
python -m http.server 8000
```

Then open:
- http://localhost:8000 (landing page)
- http://localhost:8000/dashboard_html/ (interactive dashboard; add `?lang=id` for Bahasa Indonesia)
- http://localhost:8000/reports/Columbus_Spatial_Analysis.html (bilingual HTML report)

Stop the server with `Ctrl+C`. Both `dashboard_html/index.html` and `reports/Columbus_Spatial_Analysis.html` are also self-contained and can be opened offline directly from disk.

### 2. Re-run the R analysis from scratch

Requirements: R ≥ 4.3 with `sf`, `spdep` (≥ 1.3), `spData`, `dplyr`, `tidyr`, `ggplot2`, `patchwork`, `jsonlite`, `knitr`, `rmarkdown`, `scales`, and Pandoc (bundled with RStudio).

```r
install.packages(c("sf", "spdep", "spData", "dplyr", "tidyr", "ggplot2", "patchwork",
                   "jsonlite", "knitr", "rmarkdown", "scales"))
rmarkdown::render("Columbus_Spatial_Analysis.Rmd", output_dir = "reports")
system("Rscript analysis/lisa_context.R")   # cluster location table, reads the rendered LISA output
```

Run this from the repository root, or press **Knit** in RStudio (the Rmd sends the HTML to `reports/`). It takes about 10 to 15 minutes and rewrites `output/`, `reports/` and `dashboard_html/index.html`. The seed is fixed (`20261112` for the main analysis, `20261117` for the simulation), so results are identical on every run.

## Tests

```bash
Rscript tests/validate_outputs.R                       # 108 checks on tables, JSON, RDS, figures and report
Rscript tests/check_reproducibility.R <run_a> <run_b>  # two independent knits must match byte for byte
python tests/test_html_dashboard.py . <screenshot_dir> # dashboard vs CSV, both languages, keyboard, mobile (Playwright)
python tests/check_site.py                             # verifies landing page, dashboard and report links
```

Set `CHROME_PATH` to use a specific Chrome binary for the browser test.

## Data source

The Columbus files come from the GeoDa/SAL distribution (file details: [data/geoda_sal/README.md](data/geoda_sal/README.md); data dictionary for all 20 variables, bilingual: [data/geoda_sal/data_dictionary.csv](data/geoda_sal/data_dictionary.csv); metadata identical to <https://geodacenter.github.io/data-and-lab/columbus/>; Anselin, 1988, Table 12.1). The report proves they match `spData::columbus.shp` and Anselin's typed table (`spData::columbus`): all 20 attributes and all 1,196 vertices are identical, and Queen contiguity from the geometry equals GeoDa's `columbus.gal` (236 links). Coordinates have no defined CRS, so distances are in map units; Moran's I and Geary's C are shown numerically to be invariant to distance scaling.

Licence and terms: GeoDa Center provides the data "as is", with no warranties and no formal licence; the `spData` copy used for the cross-check (version 2.3.0) is released under CC0. Cite the data as Anselin (1988), Table 12.1, and GeoDa Center (2003), *Columbus crime 1980* [Data set], <https://geodacenter.github.io/data-and-lab/columbus/>.

## AI use

The AI tools used in this project, their roles, and how their output was verified are listed in [docs/AI_USE.en.md](docs/AI_USE.en.md) ([Bahasa Indonesia](docs/AI_USE.id.md)).

## References

- Anselin, L. (1988). *Spatial Econometrics: Methods and Models*. Kluwer Academic.
- Anselin, L. (1995). Local indicators of spatial association: LISA. *Geographical Analysis, 27*(2), 93–115.
- Anselin, L. (2019). A local indicator of multivariate spatial association: Extending Geary's c. *Geographical Analysis, 51*(2), 133–150.
- Benjamini, Y., & Hochberg, Y. (1995). Controlling the false discovery rate. *Journal of the Royal Statistical Society B, 57*(1), 289–300.
- Bradley, J. V. (1978). Robustness? *British Journal of Mathematical and Statistical Psychology, 31*(2), 144–152.
- Cliff, A. D., & Ord, J. K. (1981). *Spatial Processes: Models and Applications*. Pion.
- Geary, R. C. (1954). The contiguity ratio and statistical mapping. *The Incorporated Statistician, 5*(3), 115–145.
- Moran, P. A. P. (1950). Notes on continuous stochastic phenomena. *Biometrika, 37*(1/2), 17–23.
- Ord, J. K., & Getis, A. (1995). Local spatial autocorrelation statistics. *Geographical Analysis, 27*(4), 286–306.

## Authors

Department of Statistics, Universitas Padjadjaran:

- Febrianggi Caesar Immanuel
- Rayyan Ilyas Fadani
- Bijan Ramadhan Aditri
- Gregorius Adiyatma Pradana

## License

The code in this repository is released under the [MIT License](LICENSE). Data, images, and libraries from other sources keep their own licenses and terms.
