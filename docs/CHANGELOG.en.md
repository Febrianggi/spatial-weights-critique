# Summary of version 2 changes and test results

[Bahasa Indonesia](CHANGELOG.id.md)

## 1. Methods audit

| Finding | Action | Effect |
|---|---|---|
| `localmoran_perm`, `localC_perm`, and `localG_perm` (spdep 1.3) sample neighbours **with replacement** by default (`no_repeat_in_row = FALSE`), not Anselin's (1995) conditional permutation | All local tests now use `no_repeat_in_row = TRUE`, and the conditional permutation is rewritten without spdep as a check | On Queen·W: CRIME FDR-significant areas 0 → 4. CRIME total over the 32 W: 174 → 416 |
| v1 finding "CRIME globally significant with no LISA cluster after FDR" | Corrected in Section 9.5 | That finding was an artefact of the spdep default. The discussion now explains the actual global–local relationship, including the jump in BH decisions (KNN k=4: 0, k=5: 18 areas) |
| I and C not independently verified | Recomputed with matrix algebra on the 32 weights matrices | Maximum difference 1.11e-16 (I) and 4.44e-16 (C) |
| Global permutation test not verified | Rewritten without spdep (Queen·W, CRIME) | Differences in p within Monte Carlo error |
| Monte Carlo uncertainty in p-values not reported | SE and 95% CI added for each p, plus a flag for cases at the α boundary | Monte Carlo uncertainty and α-boundary status are now recorded for every specification |
| Differences in z had no noise bound | Empirical noise bound from KNN B/W pairs (I and C identical, z differs only through permutation) | Differences in z below the noise bound are not read as real effects |
| Risk of *specification searching* not discussed | Table of p ranges across W (Section 5.3) | Ranges of p-values, effect sizes, and local maps across the 32 W are now reported explicitly |
| Permutation audit ratio used a single SE | Replaced by √2·SE (two Monte Carlo estimates) | Maximum ratio within Monte Carlo consistency bounds |

## 2. Sensitivity analysis

* **Removed:** the binomial test over non-independent criterion comparisons and all measures relative to |z| (which explode when z ≈ 0).
* **Split into three kinds:**
  * **numerical:** effect size ES = I − E(I) and 1 − C, deterministic;
  * **inferential:** z, conclusion, change against the reference, cases at the α boundary;
  * **local:** number of FDR-significant areas, % identical classes, kappa, Jaccard.
* **All measures are absolute.** Slopes against k and d are in their original units.
* **The Moran vs Geary comparison is now descriptive.** By dimension and on two scales, with explicit equivalence thresholds and no p-values.
* **The standardisation effect is explained mechanically.** It is zero for KNN and correlates with the CV of row weight sums (Spearman ρ ≈ 0.96).
* **Jackknife and rank tests** now report absolute ΔES and Δz, and the number of significant W before and after the rank transformation.

## 3. Dataset and weights validation

* **Primary source** is now the GeoDa/SAL files (`data/geoda_sal/`, from `libpysal` on PyPI, taken as data only). Equivalence with spData is shown: difference over the 20 attributes = 0, and the 1,196 vertices are identical. Anselin's retyped table is identical too.
* **Queen from the geometry is identical to GeoDa's `columbus.gal`.** Anselin's original matrix (`col.gal.nb`) differs in 3 pairs (POLYID 5–16, 25–30, 31–39). The effect on I and C is reported.
* **Justification and risk table** for each weights family (Queen/Rook/KNN/distance band/IDW, B vs W).
* **Distance units:** invariance to scaling shown numerically (~1e-15). The choice of centre point (geometric centroid vs Anselin's X/Y point) is shown not to be neutral for KNN (88–94% identical neighbours).

## 4. Discussion

Rewritten with an open correction of the v1 CRIME finding, a comparison of Moran's I and Geary's C sensitivity, area influence (jackknife and rank transformation), and new methodological implications (check software defaults, report Monte Carlo uncertainty).

## 5. Dashboard

* **v1 features kept:** filters, maps, curves, heatmap, tables, and export.
* **Result cards** now show effect size, the 95% Monte Carlo CI of p, and the α-boundary flag.
* **The sensitivity summary** is replaced by four tables: numerical, inferential, outliers/standardisation, and comparison by dimension.
* **Shiny fix:** building the summary table (a bug found by the tests).

## 6. Test results (all run on the final outputs)

| Test | Result |
|---|---|
| Knit the Rmd from an empty output folder | Succeeds, with all CSV, PNG, RDS, JSON, and the HTML report |
| Reproducibility: a second independent knit compared with the first | CSV, JSON (apart from the time stamp), and PNG identical byte for byte |
| `tests/validate_outputs.R` | Output validation passes without errors |
| HTML dashboard (Playwright + Chrome) | OK: card checks match the CSV, clean console, no overflow on mobile, touch targets >= 44px |
| LISA audit: mean(Iᵢ) = global I | 1.11e-16 |
| LISA audit: own conditional permutation vs spdep | Identical raw-p significance classes for every CRIME area |

The full log is in `tests/logs/`.

## Supervisor revision (17 November 2026): robustness simulation of weights matrices for CRIME

New chapter **10** in the report, code in `sim_crime_child.Rmd` (called by the main Rmd as a *child*), results in `output/simulasi/`. All CRIME CSV files stay identical byte for byte after re-rendering.

**Diagonal or placement (computational tests, `S01`).**

* Area labels have no effect: x and W reordered together, maximum difference 2.2e-16.
* Placement drives the result: with Queen neighbours shuffled (neighbour counts kept), Moran's I for CRIME drops from 0.515 to a mean of −0.025, equal to E(I).
* The diagonal must be zero: w_ii = 1 raises Moran's I from 0.515 to 0.599. Geary's numerator does not change; its value changes only through S0 (0.592 → 0.490).
* Symmetrisation (W + W')/2 and scaling c·W do not change the result.

**Simulation design.**

* The original CRIME values are rearranged following 5 known patterns: SAR Queen, SAR k = 4, SAR band 1.10, exponential geostatistical, and radial trend.
* Pattern strength is calibrated so that the power of the best matrix reaches 0.30, 0.50, 0.70, and 0.90.
* Replications: 5,000 for the null scenario and 1,000 per scenario. 1.6 million tests in total.
* Criteria K1–K5 and the classification thresholds (0.15 and 0.30) were fixed before the simulation.
* The first version used SAR 1/d · W and the same ρ for all generators. Those patterns were almost undetectable, so they were replaced. The classification thresholds were not changed.

**Computational tests of the simulation (`S03`, `S04`).**

* The distribution of the simulated data is exactly that of CRIME.
* Mean I rises monotonically with pattern strength.
* Results are identical when rerun with the same seed.
* Analytic test decisions match the 999-permutation test in 98% of cases (median).
* Test size for the 32 matrices lies within 0.044–0.056.

**Results (Moran's I).**

* Robust: 1/d · W and 1/d · raw.
* Sensitive: k = 2 (B/W), d ≤ 1.35 · B, d ≤ 1.65 (B/W), and 1/d² · raw.
* The other 24 matrices are intermediate, including Queen · W (maximum regret 0.228).
* Recommendation with no prior information: **1/d · W** (maximum regret 0.122).
* For Geary's C: k = 6. For both indices together, the top three are almost equal: 1/d · W, d ≤ 0.90 · W, and k = 6 · B.

**Retesting.** `tests/validate_outputs.R`: 100 passed, 0 failed. Simulation results from the main render are identical to rendering the chapter on its own.

## Revised dashboard (17 November 2026, evening)

* **Both dashboards now have two views:** *Main analysis* (all earlier features, nothing removed) and *Revision: CRIME simulation*.
* **Content of the revision view:**
  * the recommended matrix with no prior information (1/d · W) with its test size, power, and regret;
  * the best choice for Geary and for both indices;
  * the position of Queen · W;
  * the "placement" test histogram and the list of computational tests U1–U7;
  * a robust/intermediate/sensitive class board for Moran and Geary;
  * a maximum regret chart with the 0.15 and 0.30 thresholds;
  * criteria details per matrix;
  * a power heatmap of 32 matrices × 5 patterns per strength level;
  * power curves of the selected matrix against the best matrix;
  * tables of design, criteria, calibration, simulation engine checks, and rule sensitivity.
* **Dashboard data source:** the revision chapter now exports `output/rds/simulasi_crime.rds` and `output/simulasi/simulasi_crime.json`, then embeds that JSON in `dashboard_html/index.html`. The dashboard recomputes nothing.
* **New visual style for both:**
  * Inter font (SIL OFL) with tabular figures;
  * light grey background and white panels with graded radius;
  * one blue accent for selection and focus;
  * view tabs with the ARIA pattern (left/right arrows);
  * power heatmap with text contrast of at least 4.78:1;
  * touch targets of at least 44 px.
* **Tests:**
  * `tests/test_html_dashboard.py` now also checks the revision view: 64 regret values and 320 power cells matched against the simulation CSV, classification, keyboard, and a 390 px screen;
  * `tests/test_shiny_browser.py` checks the revision tab;
  * `tests/test_shiny.R` still passes (192 configurations).

## One-page CRIME-only dashboard (17 November 2026, evening)

* **One page, no tabs.** The analysis of the original data and the simulation are now one flow:
  1. recommended matrix;
  2. results for the selected matrix;
  3. CRIME map and local clusters;
  4. sensitivity on the original data;
  5. robust and sensitive matrices;
  6. power by pattern;
  7. diagonal or placement;
  8. table of 32 matrices;
  9. summary;
  10. simulation design.
* **CRIME only.** The dashboard focuses on one variable (`CRIME`).
* **One matrix choice for everything.** The toolbar drives the result cards, maps, highlights in the simulation charts, and criteria details. Clicking a matrix in the simulation section or in the table also updates the toolbar. A new toolbar button shows the recommended matrix (1/d · W).
* **Original data and simulation complement each other.** The result cards show the robustness class and regret of the selected matrix. The table of 32 matrices has simulation class and regret columns.
* **Control-room dark theme.**
  * one police-tape yellow accent for selection and focus;
  * a "POLICE LINE · DO NOT CROSS" band;
  * a header shaped as a line of mugshots with height charts, name boards holding the POLYID and CRIME value of the 4 LISA hot spots (Queen · W, FDR 5%);
  * a chalk crime-scene outline;
  * detective silhouettes, chalk outlines, and magnifying glasses scattered at random on the background each time the page opens.
  All silhouettes are drawn as original SVG; watermarked stock samples are not used. Text contrast at least 4.72:1 (WCAG AA).
* **Tests:**
  * `tests/test_html_dashboard.py`: 426 numeric checks match the CSV, including the hot-spot line-up and selection sync;
  * `tests/test_shiny.R`: 32 CRIME configurations, including the simulation panels and columns;
  * `tests/test_shiny_browser.py`: passes;
  * `tests/validate_outputs.R`: 102 passed.

## Version 3: repository for GitHub

- Shiny removed. The deliverables are the knitted Rmd HTML and the HTML dashboard.
- `Columbus_Spatial_Analysis.Rmd` is now a bilingual report (English by default, EN/ID button, `?lang=id`) that shows CRIME only, with the same dark theme as the dashboard. One knit writes `reports/Columbus_Spatial_Analysis.html` directly.
- Computation moved to `analysis/core.Rmd` (CRIME × 32 W) and `analysis/simulation.Rmd` (CRIME simulation), called as children with `include = FALSE`.
- Fix: the "mean I rises monotonically" check in the simulation read the wrong column (always true); it now reads the `Monoton naik` column. It still passes.
- English (main) and Indonesian READMEs; `validate_outputs.R` adjusted (106 passed), dashboard test 426 checks passed.

## Version 3.1: ready for GitHub Pages

- Landing page `index.html`, workflow `.github/workflows/pages.yml` (dashboard and link tests first, then deploy), and `tests/check_site.py` (assembles `_site/` and checks every link and asset with the site served under the repository subpath).
- Navigation between pages: the dashboard now links to the report, and the report's link to the dashboard and the landing page links carry the active language (`?lang=`). All links are relative.
- Inline favicon on all three pages; long paths in the report text now wrap on phone screens.
- `renv.lock` (R 4.3.3, 75 packages), `requirements-test.txt` (Playwright 1.63.0), `docs/DEPLOYMENT.md`.
- `data/geoda_sal/README.md` matched to the files actually present (`columbus.json` is not included and not used).
- Computed results unchanged: the 42 CSV, 20 PNG, and simulation files are identical byte for byte with the previous knit.

## Version 3.2: A+C look (21 November 2026)

Febri's choice: **A** (house and sedan illustration) for the landing page and report cover, **C** (statistical-archive style) for the report body, dashboard, maps, and charts. The crime-scene dark theme of the previous version is removed.

- **Removed from sources and published pages:** the "POLICE LINE" band, the mugshot line-up, chalk outlines, evidence markers, and random background silhouettes (`report_assets/report.js`). The label "Exhibit/Bukti" becomes "Figure/Gambar", "Case file" becomes "Contents".
- **Cover (A):** `assets/cover/` holds the illustration in two WebP sizes. The landing page uses `srcset`; the report embeds the 800 px version. Title, unit, and source remain bilingual text.
- **Archive style (C):** light paper, blue register lines, maroon margin, serif headings (Source Serif 4, SIL OFL, `assets/fonts/`), tabular figures. Data panels have a plain background without grid. The report's key findings are written as a numbered register.
- **One palette for all outputs:** `analysis/style.R` is used by `core.Rmd`, `simulation.Rmd`, and `report_helpers.R`; the dashboard uses the same values. HH/LL saturated, HL/LH light, not significant warm grey; Gi* and Local Geary use the HH/LL colours for the same meaning. Local Geary now separates "Other Positive" (dark yellow) from "Negative" (purple). Significance map: the smallest FDR p is darkest (the colour order was reversed in the dashboard before). CRIME values use a five-class ink-blue ramp with the unit in the legend.
- **Cues besides colour:** Moran = circle, Geary = triangle, hollow = not significant, in PNGs, report figures, and dashboard charts. Power curves use colour, shape, and line type. Text on the heatmap picks ink or white by WCAG contrast.
- **New maps:** chapter 7 of the report has the figure "How strong, and how stable" (FDR p significance map on Queen · W and a stability map: significant under how many of the 32 matrices). The dashboard has a "LISA stability across 32 matrices" layer.
- **Report ending:** chapter 9 ends with what the results mean for combined residential burglaries and vehicle thefts per 1,000 households, from the knitted figures. Three counts are kept apart: areas with significant LISA after 5% FDR, clusters (High-High or Low-Low areas; a cluster group = same-class areas connected through Queen contiguity), and spatial outliers (High-Low, Low-High), which are not cluster members. None of them is a count of incidents. Example: under 1/d · W there are 21 significant areas, namely 18 High-High in one group and 3 Low-High outliers (POLYID 7, 9, 22).
- **The 0–30 range read correctly:** on the landing page, both READMEs, the dashboard summary, and the report register, the figure is called "areas with significant LISA after 5% FDR" (clusters and outliers together), not "areas in clusters". High-High alone ranges 0–22. The dashboard shows the cluster/outlier breakdown for both comparison maps, and the LISA class map title now reads "clusters and outliers".
- The LISA comparison, POLYID highlighting on both maps, and the 260 ms colour transition with *reduced motion* support from the atlas design are kept.
- Computed results unchanged: the 42 CSV and result JSON files are identical byte for byte with the previous knit (`tests/check_reproducibility.R`, apart from the time stamp); the simulation files are identical too. Only the 20 PNGs in `output/png/` and 3 simulation PNGs change, because of their look. `tests/validate_outputs.R` 106 passed, `tests/test_html_dashboard.py` 426 checks passed, `tests/check_site.py` 0 problems (26 links and assets, 20 navigation steps).

## 21 November 2026 · Dashboard navigation and local maps

- The dashboard is split into seven tabs. The LISA comparison opens the dashboard, and the analysis button takes the comparison matrix to the Matrix results tab. Direct links, the Back button, and the EN/ID switch recognise the active tab.
- The theft-rate map and the six local analysis layers use the frame, display scale, and typography of the comparison maps. Legends keep the unit or classes of each layer.
- The name Spatial Weights Critique at the top left takes the reader to the home page in the active language. Language choices are shortened to EN and ID.
- The home button becomes "Buka Dashboard" and "Open Dashboard". The caption under the cover illustration is removed in both languages.

## 21 November 2026 · Controls and map transitions

- On the Local maps tab, the weights family, parameter, and weighting scheme selectors stay within reach while scrolling. On phones, the matrix button opens the controls above the map without moving the area being read.
- Area colours transition over 460 ms when a class changes on the local maps and the LISA comparison. Area borders stay in place. Displayed neighbour links appear over 320 ms. The reduced-motion setting shows updates immediately.
- The captions "Illustration…" and "Ilustrasi…" under the report cover image are removed from the Rmd source and the published HTML.
- The project name at the top left of the report opens the site home page in the active language, including when the reader arrives mid-chapter.

## 21 November 2026 · One matrix selector and table sorting

- The weights family, parameter, and scheme controls follow scrolling on all seven tabs. The active choice drives every view, including the LISA comparison map. The Queen · W reference stays as the fixed comparison map on the left.
- The simulation summarises the number of matrices per class. Power charts and tables highlight the matrix chosen through the weights control.
- Clicking a column heading in Tables & downloads sorts ascending or descending. The selected matrix takes the first row. When the choice moves, the previous matrix returns to column order. The CSV always uses the default order of the 32 matrices and keeps full-precision values, including while the table is sorted and the selected row is on top.

## 21 November 2026 · Selection highlights and row movement

- The tab marker, weights controls, and simulation choices move to their new position. The sensitivity chart, selected LISA area, matrix results, and power map mark the relevant changes.
- When the matrix choice changes, the selected row moves to the top and the previous row returns to column order. The CSV keeps the source order. The reduced-motion preference shows the end state directly.
- The Methods tab holds fixed explanations, so the weights selector is hidden there. The choice is kept when returning to an analysis tab.

## 2 December 2026 · Full CRIME-only cleanup

- The whole pipeline (`analysis/core.Rmd`), outputs (`output/csv/`, `output/png/`, `output/json/`, `output/rds/`), report (`Columbus_Spatial_Analysis.Rmd` and the published HTML), dashboard (`dashboard_html/template.html` and `index.html`), documentation (`README.md`, `README.id.md`, `docs/CHANGELOG.id.md`), and validation test (`tests/validate_outputs.R`) now cover only the `CRIME` variable, while keeping the raw data files in `data/geoda_sal/` intact.
- The `CRIME` permutation seed offset is kept, so all main `CRIME` figures (Moran's I, Geary's C, permutation p-values, LISA FDR 0–30, Queen · W reference = 4) and the 1.6 million simulation tests stay consistent.
- The file `output/csv/26_dekomposisi_kontribusi_outlier.csv` is removed (`CRIME` has no 1.5·IQR outliers), bringing the total to 41 CSV tables; `01_choropleth_6_variabel.png` and `02_histogram_6_variabel.png` are replaced by `01_choropleth_crime.png` and `02_histogram_crime.png`.

## 4 December 2026 · Cluster location context, data licence, and AI statement

- New script `analysis/lisa_context.R` writes `output/csv/27_konteks_wilayah_hh.csv`: core/periphery status (CP), distance to the central business district (DISCBD), and the number of matrices (out of 32) that mark each area as High-High after 5% FDR. The four High-High areas under Queen · W lie in the core; POLYID 16, 24, and 29 stay High-High under 26 of 32 matrices. The total becomes 42 CSV tables and `tests/validate_outputs.R` 108 checks.
- The READMEs (EN and ID) now include the cluster location finding, the recommendation for Geary's C (k = 6), the data terms (GeoDa "as is", spData CC0) with their citation, a link to the AI use statement, and the affiliation of all authors.
- `docs/AI_USE.md` records the roles of the AI tools and how their output was verified.
- Simulation terms in the Indonesian dashboard now use the English terms of the manuscript: maximum regret, regret, power, test size, decision agreement, and the classes Robust, Intermediate, and Sensitive. The size range is written 0.025–0.075 (α ± α/2). The change is applied identically to `dashboard_html/template.html` and `index.html`; the Indonesian README follows the same labels.

## 4 December 2026 · English terms, reference panels, bilingual documents and slides

- Indonesian text in the dashboard, report (`Columbus_Spatial_Analysis.Rmd`, `analysis/report_helpers.R`, and the published HTML), README, and change log uses English technical terms (spatial weights matrix, contiguity, k-nearest neighbours, distance band, inverse distance, row standardisation, cluster, outlier, High-High, effect size, power, test size, maximum regret, conditional permutation). CSV file and column names are unchanged. The report was not re-knitted, so labels inside the PNG figures change at the next knit.
- Dashboard: the Methods tab now has collapsible Glossary, Data dictionary, and References panels (17 references with DOIs), and the simulation design tables are grouped into three panels of the same kind. `tests/test_html_dashboard.py` follows the new button labels.
- Paired documents: `docs/CHANGELOG.en.md`, `docs/DEPLOYMENT.en.md` and `.id.md`, `docs/AI_USE.en.md` and `.id.md`, `data/geoda_sal/README.id.md`.
- `slides/Columbus_Spatial_Weights.id.pptx` and `.en.pptx`: bilingual presentation slides, with every source in the footers linked to the file in the repository and to the dashboard.

## 4 December 2026 · Floating language switch, motion, and matrix links

- The dashboard's EN / ID switch now sits at the right end of the sticky tab bar; on phones it floats at the bottom right. Keyboard order: title, Research report, tabs, then EN and ID.
- Motion when a tab opens, following the biomass-paradox dashboard: maps fill in from the city centre outwards, sensitivity lines and points and the power curves sweep in from left to right, maximum regret bars grow, power heatmap cells and table rows appear in sequence. All motion is off when the reduced-motion preference is on.
- The dashboard address keeps the selected matrix (`&w=`), including in the EN / ID links, so a copied link reopens the same view. The default matrix adds no parameter.
- The ID and EN slides gain two slides after the Simulation slide: "Five ways to generate a pattern" (G1–G5 formulas and the calibrated strength parameters from `output/simulasi/S02a_kalibrasi_kekuatan.csv`, plus the rank placement of the CRIME values) and "From calibration to maximum regret" (calibration, replication, testing, and measures). 16 slides in total.
- Slides: every link is black and underlined (the theme link colour is black too, so PowerPoint shows them the same way). The Sources slide now lists the dashboard and repository addresses directly, without an explanatory sentence.

## 4 December 2026 · Data dictionary CSV

- New file `data/geoda_sal/data_dictionary.csv`: a bilingual data dictionary for the 20 Columbus variables, the shapefile, and the GAL file (type, observed range, unit, description from the SAL metadata, and where each one is used in the analysis). Linked from both READMEs, both data READMEs, and the "Full data dictionary (CSV, 22 rows)" button in the dashboard's Data dictionary panel. The dashboard panel still shows only the variables in use.

## 4 December 2026 · Moran or Geary simulation columns in the table

- The 32-matrix table in the Tables & downloads tab gains a "Simulation columns" switch (Moran's I / Geary's C). The two rightmost columns, simulation class and max regret, can now show either Moran's I or Geary's C; the current sort carries over when the index changes. The CSV download still holds both. The dashboard test adds 32 checks of the Geary max regret against `output/simulasi/S06_kriteria_per_matriks.csv` (458 in total).

## 4 December 2026 · Regret view in the simulation heatmap

- The "Power by spatial pattern" section in the Simulation tab gains two switches: Index (Moran's I / Geary's C, kept in step with the index switch above it) and Show (Power / Regret). Regret mode shows the best power for that pattern minus the power of each matrix at the chosen level, plus a Max (20 scenarios) column that equals the maximum regret in `output/simulasi/S06_kriteria_per_matriks.csv`. The section title follows the chosen index and measure.
- The outline marking the best matrix for each pattern is thicker (4 px) so it stands out.
- The dashboard test adds 192 checks of the Geary regret at level 0.70 and of the Max column against the CSV (650 in total).
