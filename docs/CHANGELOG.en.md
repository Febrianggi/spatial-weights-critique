# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## Contents

- [2027-01-02: Ignore the Wrangler cache](#2027-01-02-ignore-the-wrangler-cache)
- [`547e0e5` (2027-01-02): The assistant uses Gemini only](#547e0e5-2027-01-02-the-assistant-uses-gemini-only)
- [`f226d88` (2027-01-02): Hide the grey scrollbar](#f226d88-2027-01-02-hide-the-grey-scrollbar)
- [`4b5e481` (2026-12-29): Match the dashboard build time to its data and tighten the assistant proxy](#4b5e481-2026-12-29-match-the-dashboard-build-time-to-its-data-and-tighten-the-assistant-proxy)
- [`6779129` (2026-12-21): Configure Cloudflare Worker URL for assistant](#6779129-2026-12-21-configure-cloudflare-worker-url-for-assistant)
- [`d595943` (2026-12-21): Add hybrid Spatial Assistant and Cloudflare Worker proxy](#d595943-2026-12-21-add-hybrid-spatial-assistant-and-cloudflare-worker-proxy)
- [`4ce0cbc` (2026-12-18): Render spatial analysis views on demand](#4ce0cbc-2026-12-18-render-spatial-analysis-views-on-demand)
- [`c959d9e` (2026-12-16): Manage files location](#c959d9e-2026-12-16-manage-files-location)
- [`c84ae0d` (2026-12-14): Add MIT License](#c84ae0d-2026-12-14-add-mit-license)
- [`4953ebc` (2026-12-12): Define the LISA test family per weights matrix](#4953ebc-2026-12-12-define-the-lisa-test-family-per-weights-matrix)
- [`bb99c58` · 2026-12-08 — Add queen-grid cursor](#bb99c58-2026-12-08-add-queen-grid-cursor)
- [`425dd55` · 2026-12-07 — Standardize EN and ID pill switcher and expand changelogs](#425dd55-2026-12-07-standardize-en-and-id-pill-switcher-and-expand-changelogs)
- [`584d4c5` · 2026-12-06 — Replace docs changelogs with per-commit history and file lists](#584d4c5-2026-12-06-replace-docs-changelogs-with-per-commit-history-and-file-lists)
- [`5a856ed` · 2026-12-04 — Add regret view with Moran and Geary switches to simulation heatmap](#5a856ed-2026-12-04-add-regret-view-with-moran-and-geary-switches-to-simulation-heatmap)
- [`92e8de0` · 2026-12-04 — Let table simulation columns switch between Moran's I and Geary's C](#92e8de0-2026-12-04-let-table-simulation-columns-switch-between-morans-i-and-gearys-c)
- [`808bbb5` · 2026-12-04 — Add bilingual data dictionary CSV and link from READMEs and dashboard](#808bbb5-2026-12-04-add-bilingual-data-dictionary-csv-and-link-from-readmes-and-dashboard)
- [`853b21d` · 2026-12-04 — Style slide links in black and list dashboard and repository URLs](#853b21d-2026-12-04-style-slide-links-in-black-and-list-dashboard-and-repository-urls)
- [`46be463` · 2026-12-04 — Move language switch to sticky tab bar, add reveal motion, and expand slides](#46be463-2026-12-04-move-language-switch-to-sticky-tab-bar-add-reveal-motion-and-expand-slides)
- [`628b41e` · 2026-12-04 — Standardize English technical terms in Indonesian text and add bilingual docs and slides](#628b41e-2026-12-04-standardize-english-technical-terms-in-indonesian-text-and-add-bilingual-docs-and-slides)
- [`253dadf` · 2026-12-04 — Standardize English simulation terms in Indonesian dashboard](#253dadf-2026-12-04-standardize-english-simulation-terms-in-indonesian-dashboard)
- [`d2cc4c5` · 2026-12-04 — Add High-High cluster location context table, data licence details, and AI use statement](#d2cc4c5-2026-12-04-add-high-high-cluster-location-context-table-data-licence-details-and-ai-use-statement)
- [`ecbcfd0` · 2026-12-02 — Restrict full analysis, outputs, report, dashboard, and docs to CRIME only](#ecbcfd0-2026-12-02-restrict-full-analysis-outputs-report-dashboard-and-docs-to-crime-only)
- [`2d1e908` · 2026-11-30 — Clean unused CSS, JS, and R code, translate internal comments, and sync assets](#2d1e908-2026-11-30-clean-unused-css-js-and-r-code-translate-internal-comments-and-sync-assets)
- [`750b864` · 2026-11-26 — Expand dashboard tab guide and add local server instructions to README](#750b864-2026-11-26-expand-dashboard-tab-guide-and-add-local-server-instructions-to-readme)
- [`70b57eb` · 2026-11-21 — Fix duplicate click handler on recommended-matrix button and settle animations in tests](#70b57eb-2026-11-21-fix-duplicate-click-handler-on-recommended-matrix-button-and-settle-animations-in-tests)
- [`60e5c78` · 2026-11-21 — Redesign dashboard and report with cover illustration and statistical-archive theme](#60e5c78-2026-11-21-redesign-dashboard-and-report-with-cover-illustration-and-statistical-archive-theme)
- [`4dd6488` · 2026-11-21 — Update bilingual README links and descriptions](#4dd6488-2026-11-21-update-bilingual-readme-links-and-descriptions)
- [`b41d14b` · 2026-11-18 — Initial upload of Columbus spatial weights sensitivity critique, report, simulation, and dashboard](#b41d14b-2026-11-18-initial-upload-of-columbus-spatial-weights-sensitivity-critique-report-simulation-and-dashboard)

---

## 2027-01-02: Ignore the Wrangler cache

Git now ignores `.wrangler/`. `wrangler deploy` creates it in `worker/` and it holds Cloudflare account details, so it must never be committed. It has never been in the history of this repository.

### Changed files (3)

- `M` `.gitignore` — ignores `.wrangler/`
- `M` `docs/CHANGELOG.en.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.id.md` — this entry in Indonesian, and the hash of the previous one

## `547e0e5` (2027-01-02): The assistant uses Gemini only

The backup AI service is removed because it is not used. The assistant now uses Google Gemini only, and still answers from the data of the site when Gemini cannot be reached.

### What changed

- **Worker (`worker/worker.js`, `worker/wrangler.toml`):** the code and settings of the backup service are gone. The oldest Gemini fallback is replaced by `gemini-3.8-flash`. The Worker has to be deployed again before this applies.
- **Display (`assets/js/bot.js`):** the note below an answer names Gemini only.

### Changed files (5)

- `M` `assets/js/bot.js` — names Gemini as the source of an answer
- `M` `docs/CHANGELOG.en.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `worker/worker.js` — asks Gemini only
- `M` `worker/wrangler.toml` — settings of the removed service are gone

---

## `f226d88` (2027-01-02): Hide the grey scrollbar

The grey scrollbar at the right edge of the page is gone. Pages still scroll with the mouse wheel, touch and the keyboard.

### What changed

- **Page and panels (`dashboard_html/template.html`):** the scrollbar of the page and of every panel that scrolls up and down is hidden.
- **Wide tables (`dashboard_html/template.html`):** areas that scroll sideways keep a thin bar without arrows, so a mouse user can see that there is more.

### Changed files (7)

- `M` `dashboard_html/index.html` — hides the scrollbars
- `M` `dashboard_html/template.html` — hides the scrollbars
- `M` `docs/CHANGELOG.en.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `index.html` — hides the scrollbars
- `M` `report_assets/report.css` — hides the scrollbars
- `M` `reports/Columbus_Spatial_Analysis.html` — hides the scrollbars

---

## `4b5e481` (2026-12-29): Match the dashboard build time to its data and tighten the assistant proxy

The dashboard carried a build time of 12 December and the exported JSON 2 December, although all of their data were equal. The assistant proxy also accepted requests that did not come from a website, and its backup provider had a wrong address.

### What changed

- **Build time (`dashboard_html/index.html`):** it now shows the time in `output/json/columbus_results.json` and the RDS file. No figure changed.
- **New check (`tests/check_site.py`):** the test fails when the data in the dashboard and the exported JSON differ.
- **Assistant proxy (`worker/worker.js`):** a question without an `Origin` header is refused, and the Groq address has its missing `/v1`. The worker has to be deployed again before this applies.

### Changed files (5)

- `M` `dashboard_html/index.html` — build time of the exported data
- `M` `tests/check_site.py` — compare the dashboard with the JSON
- `M` `worker/worker.js` — require an allowed origin, fix the Groq address
- `M` `docs/CHANGELOG.id.md` — this entry in Indonesian, and the hash of the previous one
- `M` `docs/CHANGELOG.en.md` — this entry, and the hash of the previous one

---

## `6779129` (2026-12-21): Configure Cloudflare Worker URL for assistant

The dashboard assistant now calls the deployed Cloudflare Worker.

### Changed files (1)

- `M` `assets/js/bot.js` — address of the deployed Worker

---

## `d595943` (2026-12-21): Add hybrid Spatial Assistant and Cloudflare Worker proxy

Added a bilingual hybrid data assistant ("Spatial Assistant" / "Asisten Spasial") to both the landing page and the dashboard, backed by an optional Cloudflare Worker proxy (Gemini primary with Groq failover) and an automatic offline local fallback engine.

### What changed

- **Hybrid data assistant (`assets/js/bot.js`, `assets/data/bot-data.json`):** Floating launcher, greeting nudge, bilingual chat dialog, and quick suggestion chips styled in the site's statistical-archive theme. Uses verified metrics for all 32 weights matrices, 49 neighbourhoods, jackknife checks, and simulation criteria. Runs 100% locally when `WORKER_URL` is empty and switches to AI automatically once a Cloudflare Worker URL is configured.
- **Cloudflare Worker proxy (`worker/worker.js`, `worker/wrangler.toml`):** CORS-restricted, rate-limited Worker forwarding dashboard context and user questions to Gemini (`gemini-3.5-flash-lite` with fallbacks) and Groq (`llama-3.3-70b-versatile`) without exposing API keys.
- **Page integration and site build (`index.html`, `dashboard_html/template.html`, `dashboard_html/index.html`, `tests/check_site.py`):** Loaded `assets/js/bot.js` on the landing page, dashboard template, and built dashboard, and registered `assets/js/bot.js` and `assets/data/bot-data.json` in `SITE_FILES` for GitHub Pages builds.

### Changed files (10)

<details>
<summary>Changed files (10)</summary>

- `A` `assets/data/bot-data.json` — Compact verified JSON summary of 32 weights matrices, 49 neighbourhoods, jackknife, and simulation criteria
- `A` `assets/js/bot.js` — Bilingual hybrid AI + local fallback Spatial Assistant widget
- `A` `worker/worker.js` — Cloudflare Worker proxy (Gemini primary, Groq failover)
- `A` `worker/wrangler.toml` — Wrangler deployment config for `spatial-weights-bot`
- `M` `dashboard_html/index.html` — Load `../assets/js/bot.js`
- `M` `dashboard_html/template.html` — Load `../assets/js/bot.js` to stay in sync with built dashboard
- `M` `docs/CHANGELOG.en.md` — Backfill `4ce0cbc` and record this change
- `M` `docs/CHANGELOG.id.md` — Backfill `4ce0cbc` and record this change in Indonesian
- `M` `index.html` — Load `assets/js/bot.js` on the landing page
- `M` `tests/check_site.py` — Include `assets/js/bot.js` and `assets/data/bot-data.json` in `SITE_FILES`

</details>

---

## `4ce0cbc` (2026-12-18): Render spatial analysis views on demand

The LISA comparison opens first by default. Matrix changes mark other views for refresh when opened.

### What changed

- **`dashboard_html/template.html`** Defer maps, sensitivity plots, simulation results and tables until their tab opens.

### Changed files (5)

- `M` `dashboard_html/index.html` — Apply the template changes to the standalone dashboard.
- `M` `dashboard_html/template.html` — Defer maps, sensitivity plots, simulation results and tables until their tab opens.
- `M` `tests/test_html_dashboard.py` — Check deferred views before verifying their numbers.
- `M` `docs/CHANGELOG.en.md` — Record the changes and link the previous commit.
- `M` `docs/CHANGELOG.id.md` — Record the changes and link the previous commit.

## `c959d9e` (2026-12-16): Manage files location

Moved `README.id.md` into `docs/` alongside the existing documentation files and updated relative links across `README.md` and `docs/README.id.md`.

### Changed files (4)

- `M` `README.md` — Updated relative links and repository structure
- `M` `docs/CHANGELOG.en.md` — Backfilled previous commit hash and recorded file reorganization
- `M` `docs/CHANGELOG.id.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `README.id.md` -> `docs/README.id.md` — Moved from `README.id.md` to `docs/README.id.md`

---

## `c84ae0d` (2026-12-14): Add MIT License

Added an MIT License for the code, so others may reuse it as long as the copyright notice stays with it. Both READMEs now have a License section, which also says that data, images, and libraries from other sources keep their own terms.

### Changed files (5)

- `A` `LICENSE` — MIT License text with the copyright holders
- `M` `README.md` — Added the License section and listed `LICENSE` in the repository structure
- `M` `README.id.md` — Same changes in Indonesian
- `M` `docs/CHANGELOG.en.md` — Backfilled the previous commit hash and added this entry
- `M` `docs/CHANGELOG.id.md` — Same changes in Indonesian

---

## `4953ebc` (2026-12-12): Define the LISA test family per weights matrix

Each correction covers 49 neighbourhoods within one matrix. Queen W remains the pre-stated reference.

### What changed

- **Method (`Columbus_Spatial_Analysis.Rmd`)** Place the family size beside the range over 32 matrices.
- **Interpretation (`README.md`)** Distinguish the local sensitivity analysis from the global Moran and Geary simulation.

<details><summary>Changed files (9)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Place the family size beside the range over 32 matrices.
- `M` `README.id.md` — Distinguish the local sensitivity analysis from the global Moran and Geary simulation.
- `M` `README.md` — Distinguish the local sensitivity analysis from the global Moran and Geary simulation.
- `M` `dashboard_html/index.html` — Place the family size beside the range over 32 matrices.
- `M` `dashboard_html/template.html` — Place the family size beside the range over 32 matrices.
- `M` `docs/CHANGELOG.en.md` — Record this revision and link the preceding commit.
- `M` `docs/CHANGELOG.id.md` — Record this revision and link the preceding commit.
- `M` `index.html` — Place the family size beside the range over 32 matrices.
- `M` `reports/Columbus_Spatial_Analysis.html` — Place the family size beside the range over 32 matrices.

</details>

## `bb99c58` (2026-12-08): Add queen-grid cursor

Gave the landing page, dashboard and report a shared cursor: an arrow with a 3 by 3 queen-contiguity grid whose neighbours fill in over clickable items.

### What changed

- **Custom cursor (`index.html`, `dashboard_html/template.html`, `report_assets/report.css`):** SVG data-URI cursor with a hover variant for links and buttons; text fields keep the text cursor and touch screens never show it. The built `dashboard_html/index.html` and the knitted report carry the same CSS, so re-running the build reproduces them.
- **Checks:** `tests/test_html_dashboard.py` (650 number checks) and `tests/check_site.py` pass.

### Changed files (7)

- `M` `dashboard_html/index.html` — Built dashboard with the cursor CSS
- `M` `dashboard_html/template.html` — Cursor CSS (source)
- `M` `docs/CHANGELOG.en.md` — Backfilled the previous commit hash and added this entry
- `M` `docs/CHANGELOG.id.md` — Backfilled the previous commit hash and added this entry (Indonesian)
- `M` `index.html` — Cursor CSS on the landing page
- `M` `report_assets/report.css` — Cursor CSS for the report
- `M` `reports/Columbus_Spatial_Analysis.html` — Knitted report with the same cursor CSS

---

## `425dd55` (2026-12-07): Standardize EN and ID pill switcher and expand changelogs

Restyled the EN/ID language switchers across the landing page, interactive dashboard, and knitted report into a unified minimalist rounded pill, and overhauled both `docs/` changelogs with a clickable table of contents, structured summaries, and per-file notes.

### What changed

- **Landing page and report pill switcher (`index.html`, `report_assets/report.css`, `reports/Columbus_Spatial_Analysis.html`):** Restyled `.lang` into a rounded frosted pill (`border-radius: 999px`) with active solid dark pill highlight, hover background, and `prefers-reduced-motion` support.
- **Dashboard sticky pill switcher (`dashboard_html/template.html`, `dashboard_html/index.html`):** Updated `.lang-float` in the sticky tab bar and mobile bottom-right float to match the same rounded pill geometry and focus-visible states.
- **Changelog overhaul (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Backfilled commit `584d4c5`, added clickable `github-slugger` Table of Contents links, expanded narrative summaries, and annotated every changed file across all commits.

### Changed files (7)

- `M` `dashboard_html/index.html` — Rebuilt dashboard with rounded `.lang-float` pill switcher
- `M` `dashboard_html/template.html` — Restyled `.lang-float` EN/ID switcher into minimalist rounded pill
- `M` `docs/CHANGELOG.en.md` — Overhauled English changelog with ToC, narrative summaries, and per-file notes
- `M` `docs/CHANGELOG.id.md` — Overhauled Indonesian changelog with ToC, narrative summaries, and per-file notes
- `M` `index.html` — Restyled landing-page `.lang` switcher into rounded pill matching dashboard
- `M` `report_assets/report.css` — Restyled report `.lang` switcher into rounded pill with reduced-motion fallback
- `M` `reports/Columbus_Spatial_Analysis.html` — Updated embedded report CSS for the rounded `.lang` pill switcher

---

## `584d4c5` (2026-12-06): Replace docs changelogs with per-commit history and file lists

Rebuilt both `docs/CHANGELOG.en.md` and `docs/CHANGELOG.id.md` into chronological commit-by-commit histories with complete `A`/`M`/`D`/`R` file lists covering all 15 earlier commits.

### What changed

- **Structured per-commit logs (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Standardized bilingual headers, status legends, commit summaries, and complete file inventories from `b41d14b` through `5a856ed`.

### Changed files (2)

- `M` `docs/CHANGELOG.en.md` — Replaced `docs/CHANGELOG.en.md` with per-commit history and complete file lists
- `M` `docs/CHANGELOG.id.md` — Replaced `docs/CHANGELOG.id.md` with per-commit history and complete file lists

---

## `5a856ed` (2026-12-04): Add regret view with Moran and Geary switches to simulation heatmap

Enhanced the simulation heatmap with Index (Moran's I / Geary's C) and Show (Power / Regret) toggles, a `Max (20 scenarios)` column, and a thicker 4 px outline for the recommended best matrix, backed by expanded Playwright browser checks.

### What changed

- **Heatmap toggles and Max column (`dashboard_html/template.html`, `dashboard_html/index.html`):** Added `#segIx2` and `#segMeas` controls, synchronized index selection with the simulation table, added the 6th `Max` summary column in Regret mode, and thickened the best-matrix outline to 4 px.
- **Automated Playwright tests (`tests/test_html_dashboard.py`):** Added 192 assertions validating Geary's C regret cells, Max column values, and level switching (650 checks total).
- **Changelogs (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Recorded the heatmap regret feature and test expansion.

### Changed files (5)

- `M` `dashboard_html/index.html` — Rebuilt dashboard with Power/Regret and Moran/Geary heatmap toggles and 4 px best-matrix border
- `M` `dashboard_html/template.html` — Added `#segIx2` and `#segMeas` controls, Max regret column, and 4 px best-matrix CSS outline
- `M` `docs/CHANGELOG.en.md` — Logged simulation heatmap regret-view update in English changelog
- `M` `docs/CHANGELOG.id.md` — Logged simulation heatmap regret-view update in Indonesian changelog
- `M` `tests/test_html_dashboard.py` — Added 192 Playwright assertions covering Geary's C regret view and Max column (650 checks total)

---

## `92e8de0` (2026-12-04): Let table simulation columns switch between Moran's I and Geary's C

Added an index toggle (`Moran's I` / `Geary's C`) to the 32-matrix comparison table's simulation columns while keeping active column sorting and full CSV/JSON downloads intact.

### What changed

- **Table simulation-column switch (`dashboard_html/template.html`, `dashboard_html/index.html`):** Added `#segTblIx` toggle updating the two simulation columns without resetting the active sort order or CSV export.
- **Playwright verification (`tests/test_html_dashboard.py`):** Added 32 checks verifying Geary's C `Max regret (Geary)` values and `aria-sort` persistence (458 checks total).
- **Changelogs (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Documented the table column switcher update.

### Changed files (5)

- `M` `dashboard_html/index.html` — Rebuilt dashboard with table simulation-column index toggle
- `M` `dashboard_html/template.html` — Added `#segTblIx` toggle switching table simulation columns between Moran's I and Geary's C
- `M` `docs/CHANGELOG.en.md` — Logged table simulation-column switcher in English changelog
- `M` `docs/CHANGELOG.id.md` — Logged table simulation-column switcher in Indonesian changelog
- `M` `tests/test_html_dashboard.py` — Added 32 Playwright checks verifying Geary/Moran table columns and active sort preservation (458 total)

---

## `808bbb5` (2026-12-04): Add bilingual data dictionary CSV and link from READMEs and dashboard

Created a downloadable 22-row bilingual data dictionary CSV covering every Columbus shapefile attribute, polygon geometry, and GAL contiguity file, and linked it across the dashboard, dataset docs, and READMEs.

### What changed

- **Bilingual data dictionary (`data/geoda_sal/data_dictionary.csv`):** Documented all 20 tabular variables (`AREA` through `NEIGNO`), `columbus.shp`, and `columbus.gal` with ranges, units, and analysis roles in English and Indonesian.
- **Cross-links (`dashboard_html/template.html`, `dashboard_html/index.html`, `README.md`, `README.id.md`, `data/geoda_sal/README*.md`, `docs/CHANGELOG.*.md`):** Added direct download/reference links in the dashboard Methods panel and documentation.

<details>
<summary>Changed files (9)</summary>

- `M` `README.id.md` — Linked bilingual data dictionary CSV from Indonesian README
- `M` `README.md` — Linked bilingual data dictionary CSV from English README
- `M` `dashboard_html/index.html` — Rebuilt dashboard with data dictionary CSV download link
- `M` `dashboard_html/template.html` — Added data dictionary CSV link in the Methods Data dictionary panel
- `M` `data/geoda_sal/README.id.md` — Linked `data_dictionary.csv` in Indonesian dataset notes
- `M` `data/geoda_sal/README.md` — Linked `data_dictionary.csv` in English dataset notes
- `A` `data/geoda_sal/data_dictionary.csv` — Added 22-row bilingual data dictionary covering 20 variables, `.shp`, and `.gal`
- `M` `docs/CHANGELOG.en.md` — Logged data dictionary addition in English changelog
- `M` `docs/CHANGELOG.id.md` — Logged data dictionary addition in Indonesian changelog

</details>

---

## `853b21d` (2026-12-04): Style slide links in black and list dashboard and repository URLs

Adjusted hyperlink styling across both bilingual PowerPoint decks to render in underlined black text and added explicit live dashboard and GitHub repository URLs on the Sources slide.

### What changed

- **Presentation deck updates (`slides/Columbus_Spatial_Weights.en.pptx`, `slides/Columbus_Spatial_Weights.id.pptx`):** Styled hyperlinks consistently in black with underlines and listed full dashboard/repo addresses.
- **Changelogs (`docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Recorded the slide link formatting update.

### Changed files (4)

- `M` `docs/CHANGELOG.en.md` — Logged slide link styling update in English changelog
- `M` `docs/CHANGELOG.id.md` — Logged slide link styling update in Indonesian changelog
- `M` `slides/Columbus_Spatial_Weights.en.pptx` — Styled links in black with underline and listed dashboard/repo URLs on English Sources slide
- `M` `slides/Columbus_Spatial_Weights.id.pptx` — Styled links in black with underline and listed dashboard/repo URLs on Indonesian Sources slide

---

## `46be463` (2026-12-04): Move language switch to sticky tab bar, add reveal motion, and expand slides

Moved the dashboard EN/ID switch into the sticky tab bar while preserving `?lang=` and `&w=` URL parameters, added reduced-motion-safe reveal animations and matrix deep links, and expanded both presentation decks to 16 slides.

### What changed

- **Sticky language switch and motion (`dashboard_html/template.html`, `dashboard_html/index.html`, `tests/test_html_dashboard.py`):** Kept `.lang-float` accessible on scroll (floating bottom-right on phones), preserved active matrix state across language switches, and updated Playwright checks.
- **Presentation expansion (`slides/Columbus_Spatial_Weights.en.pptx`, `slides/Columbus_Spatial_Weights.id.pptx`):** Added two slides covering data generation and robustness simulation (16 slides total).
- **Documentation (`README.md`, `README.id.md`, `docs/CHANGELOG.en.md`, `docs/CHANGELOG.id.md`):** Documented the sticky language switch and URL state behavior.

<details>
<summary>Changed files (9)</summary>

- `M` `README.id.md` — Documented sticky tab-bar language switcher and URL state in Indonesian README
- `M` `README.md` — Documented sticky tab-bar language switcher and URL state in English README
- `M` `dashboard_html/index.html` — Rebuilt dashboard with sticky `.lang-float` switcher, reveal motion, and matrix links
- `M` `dashboard_html/template.html` — Moved EN/ID switch into sticky tab bar with `?lang=` + `&w=` state and added reveal animations
- `M` `docs/CHANGELOG.en.md` — Logged sticky language switch, motion, and slide expansion in English changelog
- `M` `docs/CHANGELOG.id.md` — Logged sticky language switch, motion, and slide expansion in Indonesian changelog
- `M` `slides/Columbus_Spatial_Weights.en.pptx` — Added data-generation and simulation slides (16 slides total) in English deck
- `M` `slides/Columbus_Spatial_Weights.id.pptx` — Added data-generation and simulation slides (16 slides total) in Indonesian deck
- `M` `tests/test_html_dashboard.py` — Updated Playwright assertions for sticky language switch and URL state

</details>

---

## `628b41e` (2026-12-04): Standardize English technical terms in Indonesian text and add bilingual docs and slides

Aligned Indonesian report, dashboard, and documentation prose to standard English spatial-statistics terms, added collapsible Glossary, Data dictionary, and References panels, paired every doc file into `.en.md`/`.id.md`, and created bilingual `.pptx` slide decks.

### What changed

- **Report and dashboard terminology (`Columbus_Spatial_Analysis.Rmd`, `analysis/report_helpers.R`, `reports/Columbus_Spatial_Analysis.html`, `dashboard_html/`):** Standardized Indonesian labels and added collapsible Glossary, Data dictionary, and References panels.
- **Bilingual doc pairs (`docs/AI_USE.*.md`, `docs/DEPLOYMENT.*.md`, `docs/CHANGELOG.*.md`, `data/geoda_sal/README.id.md`):** Renamed existing English docs to `.en.md` and added Indonesian counterparts alongside `docs/CHANGELOG.en.md`.
- **Slides and tests (`slides/Columbus_Spatial_Weights.*.pptx`, `tests/test_html_dashboard.py`, `README*.md`):** Added English and Indonesian presentation decks and updated dashboard Playwright tests.

<details>
<summary>Changed files (18)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Standardized English technical terms in Indonesian prose and updated report source
- `M` `README.id.md` — Linked bilingual docs/slides and standardized technical terms
- `M` `README.md` — Linked bilingual docs/slides and standardized technical terms
- `M` `analysis/report_helpers.R` — Updated bilingual report table/figure labels and glossary helpers
- `M` `dashboard_html/index.html` — Added Glossary, Data dictionary, and References panels plus standardized Indonesian terms
- `M` `dashboard_html/template.html` — Added Glossary, Data dictionary, and References panels plus standardized Indonesian terms
- `A` `data/geoda_sal/README.id.md` — Added Indonesian GeoDa/SAL dataset documentation
- `M` `data/geoda_sal/README.md` — Linked Indonesian dataset notes in English GeoDa/SAL README
- `R` `docs/AI_USE.md` -> `docs/AI_USE.en.md` — Renamed `docs/AI_USE.md` to `docs/AI_USE.en.md` for bilingual pairing
- `A` `docs/AI_USE.id.md` — Added Indonesian AI use statement and verification log
- `A` `docs/CHANGELOG.en.md` — Added English changelog mirroring Indonesian history
- `M` `docs/CHANGELOG.id.md` — Updated Indonesian changelog and linked English version
- `R` `docs/DEPLOYMENT.md` -> `docs/DEPLOYMENT.en.md` — Renamed `docs/DEPLOYMENT.md` to `docs/DEPLOYMENT.en.md` for bilingual pairing
- `A` `docs/DEPLOYMENT.id.md` — Added Indonesian publishing, R package, and test documentation
- `M` `reports/Columbus_Spatial_Analysis.html` — Re-knitted bilingual report HTML with standardized terminology
- `A` `slides/Columbus_Spatial_Weights.en.pptx` — Added English PowerPoint presentation deck
- `A` `slides/Columbus_Spatial_Weights.id.pptx` — Added Indonesian PowerPoint presentation deck
- `M` `tests/test_html_dashboard.py` — Updated dashboard test selectors for standardized terms and reference panels

</details>

---

## `253dadf` (2026-12-04): Standardize English simulation terms in Indonesian dashboard

Standardized simulation-criteria and robustness-class terminology (`maximum regret`, `power`, `test size`, `Robust`, `Intermediate`, `Sensitive`) across Indonesian dashboard labels and documentation.

### What changed

- **Indonesian UI labels (`dashboard_html/template.html`, `dashboard_html/index.html`):** Replaced translated simulation terms with standardized English technical terms inside Indonesian explanations.
- **Documentation sync (`README.id.md`, `docs/CHANGELOG.id.md`):** Aligned Indonesian README simulation table and changelog wording.

### Changed files (4)

- `M` `README.id.md` — Standardized simulation terms (`maximum regret`, `power`, `test size`, `Robust`) in Indonesian README
- `M` `dashboard_html/index.html` — Rebuilt dashboard with standardized English simulation terms in Indonesian labels
- `M` `dashboard_html/template.html` — Updated Indonesian simulation labels in dashboard template
- `M` `docs/CHANGELOG.id.md` — Logged simulation-term standardization in Indonesian changelog

---

## `d2cc4c5` (2026-12-04): Add High-High cluster location context table, data licence details, and AI use statement

Added a geographic context analysis for High-High LISA clusters showing all four Queen · W hotspots sit inside the urban core near the CBD, documented GeoDa/SAL data licence terms, and added an explicit AI use and verification disclosure.

### What changed

- **Cluster location context (`analysis/lisa_context.R`, `output/csv/27_konteks_wilayah_hh.csv`):** Computed core/periphery (`CP`), distance to CBD (`DISCBD`), and High-High frequency across all 32 matrices for every Columbus neighbourhood.
- **Documentation and AI disclosure (`README.md`, `README.id.md`, `docs/AI_USE.md`, `docs/CHANGELOG.id.md`):** Summarized High-High location findings, clarified GeoDa/SAL data licence, and added the initial AI use log.

### Changed files (6)

- `M` `README.id.md` — Added High-High cluster location findings and data licence terms in Indonesian README
- `M` `README.md` — Added High-High cluster location findings and data licence terms in English README
- `A` `analysis/lisa_context.R` — Added R script computing core/periphery, CBD distance, and matrix stability for High-High clusters
- `A` `docs/AI_USE.md` — Added initial AI use disclosure and verification log
- `M` `docs/CHANGELOG.id.md` — Logged cluster context table and AI statement in Indonesian changelog
- `A` `output/csv/27_konteks_wilayah_hh.csv` — Added High-High cluster location context table across 49 Columbus neighbourhoods

---

## `ecbcfd0` (2026-12-02): Restrict full analysis, outputs, report, dashboard, and docs to CRIME only

Scoped the entire analytical pipeline, exported tables, figures, RDS/JSON artifacts, knitted report, interactive dashboard, documentation, and output validation exclusively to the `CRIME` variable while keeping the raw `data/geoda_sal/` source files untouched.

### What changed

- **Analysis and simulation scripts (`Columbus_Spatial_Analysis.Rmd`, `analysis/core.Rmd`, `analysis/simulation.Rmd`):** Removed multi-variable loops across the 5 other socioeconomic variables and regenerated `output/rds/` and `output/simulasi/` for `CRIME` only.
- **Regenerated CSV, PNG, and JSON outputs (`output/csv/`, `output/png/`, `output/json/columbus_results.json`):** Replaced 6-variable choropleth/histogram plots with `CRIME`-only figures, removed `26_dekomposisi_kontribusi_outlier.csv`, and re-exported 35+ CSV tables.
- **Report, dashboard, docs, and tests (`reports/Columbus_Spatial_Analysis.html`, `dashboard_html/`, `README*.md`, `docs/CHANGELOG.id.md`, `tests/validate_outputs.R`):** Re-knitted the bilingual report, removed variable switching from the dashboard, updated READMEs, and tightened validation checks.

<details>
<summary>Changed files (78)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Scoped report chapters and narrative strictly to `CRIME`
- `M` `README.id.md` — Scoped key findings, tables, and documentation strictly to `CRIME`
- `M` `README.md` — Scoped key findings, tables, and documentation strictly to `CRIME`
- `M` `analysis/core.Rmd` — Scoped core global, sensitivity, and LISA computations exclusively to `CRIME`
- `M` `analysis/simulation.Rmd` — Updated simulation inputs/outputs for `CRIME`-only pipeline
- `M` `dashboard_html/index.html` — Removed non-CRIME variable selector and rebuilt dashboard for `CRIME` only
- `M` `dashboard_html/template.html` — Removed non-CRIME variable selector and rebuilt dashboard for `CRIME` only
- `M` `docs/CHANGELOG.id.md` — Logged `CRIME`-only scope change in Indonesian changelog
- `M` `output/csv/01_validasi_data.csv` — Regenerated `01_validasi_data.csv` for `CRIME` only
- `M` `output/csv/01b_kesetaraan_geoda_spdata.csv` — Regenerated `01b_kesetaraan_geoda_spdata.csv` for `CRIME` only
- `M` `output/csv/03_statistik_deskriptif.csv` — Regenerated `03_statistik_deskriptif.csv` for `CRIME` only
- `M` `output/csv/04c_moran_geary_kontiguitas_anselin.csv` — Regenerated `04c_moran_geary_kontiguitas_anselin.csv` for `CRIME` only
- `M` `output/csv/04d_uji_satuan_dan_centroid.csv` — Regenerated `04d_uji_satuan_dan_centroid.csv` for `CRIME` only
- `M` `output/csv/04e_knn_centroid_vs_titik_anselin.csv` — Regenerated `04e_knn_centroid_vs_titik_anselin.csv` for `CRIME` only
- `M` `output/csv/05_global_moran_geary_semua_spesifikasi.csv` — Regenerated `05_global_moran_geary_semua_spesifikasi.csv` for `CRIME` only
- `M` `output/csv/05b_audit_metodologi.csv` — Regenerated `05b_audit_metodologi.csv` for `CRIME` only
- `M` `output/csv/05c_audit_permutasi_independen.csv` — Regenerated `05c_audit_permutasi_independen.csv` for `CRIME` only
- `M` `output/csv/05d_risiko_specification_searching.csv` — Regenerated `05d_risiko_specification_searching.csv` for `CRIME` only
- `M` `output/csv/06_sensitivitas_numerik.csv` — Regenerated `06_sensitivitas_numerik.csv` for `CRIME` only
- `M` `output/csv/07_sensitivitas_inferensial.csv` — Regenerated `07_sensitivitas_inferensial.csv` for `CRIME` only
- `M` `output/csv/07b_sensitivitas_per_keluarga.csv` — Regenerated `07b_sensitivitas_per_keluarga.csv` for `CRIME` only
- `M` `output/csv/08b_kemiringan_respons_k_dan_jarak.csv` — Regenerated `08b_kemiringan_respons_k_dan_jarak.csv` for `CRIME` only
- `M` `output/csv/09_efek_standardisasi_pasangan.csv` — Regenerated `09_efek_standardisasi_pasangan.csv` for `CRIME` only
- `M` `output/csv/10_efek_standardisasi_ringkasan.csv` — Regenerated `10_efek_standardisasi_ringkasan.csv` for `CRIME` only
- `M` `output/csv/10b_efek_standardisasi_vs_keragaman_tetangga.csv` — Regenerated `10b_efek_standardisasi_vs_keragaman_tetangga.csv` for `CRIME` only
- `M` `output/csv/11_kesepakatan_moran_geary.csv` — Regenerated `11_kesepakatan_moran_geary.csv` for `CRIME` only
- `M` `output/csv/12_kesepakatan_ringkasan.csv` — Regenerated `12_kesepakatan_ringkasan.csv` for `CRIME` only
- `M` `output/csv/13_jackknife_detail.csv` — Regenerated `13_jackknife_detail.csv` for `CRIME` only
- `M` `output/csv/14_jackknife_ringkasan.csv` — Regenerated `14_jackknife_ringkasan.csv` for `CRIME` only
- `M` `output/csv/15_transformasi_peringkat_detail.csv` — Regenerated `15_transformasi_peringkat_detail.csv` for `CRIME` only
- `M` `output/csv/16_transformasi_peringkat_ringkasan.csv` — Regenerated `16_transformasi_peringkat_ringkasan.csv` for `CRIME` only
- `M` `output/csv/17_perbandingan_sensitivitas_moran_geary.csv` — Regenerated `17_perbandingan_sensitivitas_moran_geary.csv` for `CRIME` only
- `M` `output/csv/18_perbandingan_sensitivitas_hitungan.csv` — Regenerated `18_perbandingan_sensitivitas_hitungan.csv` for `CRIME` only
- `M` `output/csv/19_lisa_semua_spesifikasi.csv` — Regenerated `19_lisa_semua_spesifikasi.csv` for `CRIME` only
- `M` `output/csv/19b_audit_lisa.csv` — Regenerated `19b_audit_lisa.csv` for `CRIME` only
- `M` `output/csv/19c_audit_lisa_detail.csv` — Regenerated `19c_audit_lisa_detail.csv` for `CRIME` only
- `M` `output/csv/19f_lisa_permutasi_v1_vs_v2.csv` — Regenerated `19f_lisa_permutasi_v1_vs_v2.csv` for `CRIME` only
- `M` `output/csv/20_lisa_ringkasan_per_spesifikasi.csv` — Regenerated `20_lisa_ringkasan_per_spesifikasi.csv` for `CRIME` only
- `M` `output/csv/20b_sensitivitas_lokal.csv` — Regenerated `20b_sensitivitas_lokal.csv` for `CRIME` only
- `M` `output/csv/21_lisa_stabilitas_per_wilayah.csv` — Regenerated `21_lisa_stabilitas_per_wilayah.csv` for `CRIME` only
- `M` `output/csv/22_local_geary_dan_gistar_queen.csv` — Regenerated `22_local_geary_dan_gistar_queen.csv` for `CRIME` only
- `M` `output/csv/23_perbandingan_lisa_gistar_localgeary.csv` — Regenerated `23_perbandingan_lisa_gistar_localgeary.csv` for `CRIME` only
- `M` `output/csv/24_konsistensi_global_lokal.csv` — Regenerated `24_konsistensi_global_lokal.csv` for `CRIME` only
- `M` `output/csv/25_konsistensi_global_lokal_ringkasan.csv` — Regenerated `25_konsistensi_global_lokal_ringkasan.csv` for `CRIME` only
- `D` `output/csv/26_dekomposisi_kontribusi_outlier.csv` — Removed multi-variable table `26_dekomposisi_kontribusi_outlier.csv`
- `M` `output/json/columbus_results.json` — Regenerated dashboard JSON payload with `CRIME`-only results
- `D` `output/png/01_choropleth_6_variabel.png` — Removed 6-variable figure `01_choropleth_6_variabel.png`
- `A` `output/png/01_choropleth_crime.png` — Added `CRIME`-only figure `01_choropleth_crime.png`
- `D` `output/png/02_histogram_6_variabel.png` — Removed 6-variable figure `02_histogram_6_variabel.png`
- `A` `output/png/02_histogram_crime.png` — Added `CRIME`-only figure `02_histogram_crime.png`
- `M` `output/png/03_graf_ketetanggaan.png` — Regenerated `CRIME`-only figure `03_graf_ketetanggaan.png`
- `M` `output/png/04_kepadatan_ketetanggaan.png` — Regenerated `CRIME`-only figure `04_kepadatan_ketetanggaan.png`
- `M` `output/png/05_matriks_bobot_heatmap.png` — Regenerated `CRIME`-only figure `05_matriks_bobot_heatmap.png`
- `M` `output/png/06_global_z_semua_spesifikasi.png` — Regenerated `CRIME`-only figure `06_global_z_semua_spesifikasi.png`
- `M` `output/png/07_kurva_sensitivitas_z.png` — Regenerated `CRIME`-only figure `07_kurva_sensitivitas_z.png`
- `M` `output/png/08_kurva_sensitivitas_ukuran_efek.png` — Regenerated `CRIME`-only figure `08_kurva_sensitivitas_ukuran_efek.png`
- `M` `output/png/09_agreement_heatmap.png` — Regenerated `CRIME`-only figure `09_agreement_heatmap.png`
- `M` `output/png/10_scatter_z_moran_vs_geary.png` — Regenerated `CRIME`-only figure `10_scatter_z_moran_vs_geary.png`
- `M` `output/png/11_jackknife_influence.png` — Regenerated `CRIME`-only figure `11_jackknife_influence.png`
- `M` `output/png/12_perbandingan_sensitivitas_moran_geary.png` — Regenerated `CRIME`-only figure `12_perbandingan_sensitivitas_moran_geary.png`
- `M` `output/png/13_lisa_cluster_map_acuan_fdr.png` — Regenerated `CRIME`-only figure `13_lisa_cluster_map_acuan_fdr.png`
- `M` `output/png/14_lisa_cluster_map_acuan_pmentah.png` — Regenerated `CRIME`-only figure `14_lisa_cluster_map_acuan_pmentah.png`
- `M` `output/png/15_lisa_significance_map_acuan.png` — Regenerated `CRIME`-only figure `15_lisa_significance_map_acuan.png`
- `M` `output/png/16_lisa_stabilitas_vs_acuan.png` — Regenerated `CRIME`-only figure `16_lisa_stabilitas_vs_acuan.png`
- `M` `output/png/17_lisa_kelas_per_wilayah_CRIME.png` — Regenerated `CRIME`-only figure `17_lisa_kelas_per_wilayah_CRIME.png`
- `M` `output/png/18_getis_ord_gistar_queen.png` — Regenerated `CRIME`-only figure `18_getis_ord_gistar_queen.png`
- `M` `output/png/19_local_geary_queen.png` — Regenerated `CRIME`-only figure `19_local_geary_queen.png`
- `M` `output/png/20_moran_scatterplot_acuan.png` — Regenerated `CRIME`-only figure `20_moran_scatterplot_acuan.png`
- `M` `output/rds/columbus_results.rds` — Updated saved R object `columbus_results.rds` for `CRIME` only
- `M` `output/rds/simulasi_crime.rds` — Updated saved R object `simulasi_crime.rds` for `CRIME` only
- `M` `output/rds/weights_listw.rds` — Updated saved R object `weights_listw.rds` for `CRIME` only
- `M` `output/simulasi/S02_hasil_simulasi_lengkap.csv` — Regenerated simulation artifact `S02_hasil_simulasi_lengkap.csv` for `CRIME`
- `M` `output/simulasi/S05_ukuran_uji.png` — Regenerated simulation artifact `S05_ukuran_uji.png` for `CRIME`
- `M` `output/simulasi/S07_daya_tingkat050.png` — Regenerated simulation artifact `S07_daya_tingkat050.png` for `CRIME`
- `M` `output/simulasi/S08_kurva_daya.png` — Regenerated simulation artifact `S08_kurva_daya.png` for `CRIME`
- `M` `output/simulasi/simulasi_crime.json` — Regenerated simulation artifact `simulasi_crime.json` for `CRIME`
- `M` `reports/Columbus_Spatial_Analysis.html` — Re-knitted self-contained `CRIME`-only bilingual report
- `M` `tests/validate_outputs.R` — Updated output validation assertions for `CRIME`-only tables and figures

</details>

---

## `2d1e908` (2026-11-30): Clean unused CSS, JS, and R code, translate internal comments, and sync assets

Removed dead CSS, JavaScript, and R code blocks across the repository, translated internal source comments to English for consistency, and resynced the dashboard, report, and automated test suite.

### What changed

- **R analysis and report cleanup (`Columbus_Spatial_Analysis.Rmd`, `analysis/core.Rmd`, `analysis/report_helpers.R`, `analysis/simulation.Rmd`):** Removed dead code and translated internal R comments to English.
- **Frontend and report sync (`dashboard_html/template.html`, `dashboard_html/index.html`, `report_assets/report.css`, `reports/Columbus_Spatial_Analysis.html`, `docs/DEPLOYMENT.md`):** Trimmed unused CSS/JS rules and resynced built HTML artifacts.
- **Test suite cleanup (`tests/check_reproducibility.R`, `tests/test_html_dashboard.py`, `tests/validate_outputs.R`):** Translated internal test comments to English.

<details>
<summary>Changed files (12)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Removed dead R code and translated internal comments to English in `Columbus_Spatial_Analysis.Rmd`
- `M` `analysis/core.Rmd` — Removed dead R code and translated internal comments to English in `core.Rmd`
- `M` `analysis/report_helpers.R` — Removed dead R code and translated internal comments to English in `report_helpers.R`
- `M` `analysis/simulation.Rmd` — Removed dead R code and translated internal comments to English in `simulation.Rmd`
- `M` `dashboard_html/index.html` — Cleaned unused CSS/JS and synced English internal comments in dashboard
- `M` `dashboard_html/template.html` — Cleaned unused CSS/JS and synced English internal comments in dashboard
- `M` `docs/DEPLOYMENT.md` — Minor text cleanup in deployment guide
- `M` `report_assets/report.css` — Removed unused CSS selectors in report stylesheet
- `M` `reports/Columbus_Spatial_Analysis.html` — Rebuilt report HTML with cleaned CSS assets
- `M` `tests/check_reproducibility.R` — Translated internal test comments to English in `check_reproducibility.R`
- `M` `tests/test_html_dashboard.py` — Translated internal test comments to English in `test_html_dashboard.py`
- `M` `tests/validate_outputs.R` — Translated internal test comments to English in `validate_outputs.R`

</details>

---

## `750b864` (2026-11-26): Expand dashboard tab guide and add local server instructions to README

Expanded both READMEs with a tab-by-tab reading guide for the 7-tab interactive dashboard and clear `python -m http.server 8000` local-serving instructions.

### What changed

- **Dashboard guide and local run steps (`README.md`, `README.id.md`):** Added exact descriptions for all 7 tabs (`LISA comparison`, `Local maps`, `Matrix results`, `Sensitivity`, `Simulation`, `Methods`, `Tables & downloads`) and local HTTP URLs.

### Changed files (2)

- `M` `README.id.md` — Expanded per-tab reading guide and local HTTP server instructions in Indonesian README
- `M` `README.md` — Expanded per-tab reading guide and local HTTP server instructions in English README

---

## `70b57eb` (2026-11-21): Fix duplicate click handler on recommended-matrix button and settle animations in tests

Removed a duplicate click event listener on the recommended-matrix button in the dashboard template/build and ensured CSS animations finish before Playwright verifies computed DOM state.

### What changed

- **Duplicate listener fix (`dashboard_html/template.html`, `dashboard_html/index.html`):** Deduplicated the click handler bound to the recommended-matrix button.
- **Test stability (`tests/test_html_dashboard.py`):** Settled active animations prior to asserting interactive dashboard states.

### Changed files (3)

- `M` `dashboard_html/index.html` — Rebuilt dashboard without duplicate click listener on recommended-matrix button
- `M` `dashboard_html/template.html` — Removed duplicate click handler on the recommended-matrix button
- `M` `tests/test_html_dashboard.py` — Waited for animations to settle before Playwright DOM checks

---

## `60e5c78` (2026-11-21): Redesign dashboard and report with cover illustration and statistical-archive theme

Applied a cohesive statistical-archive visual identity across the landing page, knitted report, dashboard, and every generated plot using a shared R palette (`analysis/style.R`), Source Serif 4 typography, and custom cover illustrations.

### What changed

- **Shared archive theme and assets (`analysis/style.R`, `assets/cover/*.webp`, `assets/fonts/source-serif-4-*`):** Introduced a single color-per-class palette, cover illustration variants, and self-hosted Source Serif 4 fonts.
- **Rebuilt plots, report, landing page, and dashboard (`Columbus_Spatial_Analysis.Rmd`, `analysis/`, `output/`, `report_assets/`, `reports/`, `index.html`, `dashboard_html/`):** Regenerated all PNG figures, re-knitted the bilingual HTML report, and redesigned the dashboard and landing page.
- **Tests and docs (`tests/check_site.py`, `tests/test_html_dashboard.py`, `README*.md`, `docs/CHANGELOG.id.md`):** Updated site/browser tests and documentation to match the redesigned UI.

<details>
<summary>Changed files (46)</summary>

- `M` `Columbus_Spatial_Analysis.Rmd` — Updated `Columbus_Spatial_Analysis.Rmd` to use shared archive palette and updated report layout
- `M` `README.id.md` — Updated README copy for redesigned dashboard and report
- `M` `README.md` — Updated README copy for redesigned dashboard and report
- `M` `analysis/core.Rmd` — Updated `core.Rmd` to use shared archive palette and updated report layout
- `M` `analysis/report_helpers.R` — Updated `report_helpers.R` to use shared archive palette and updated report layout
- `M` `analysis/simulation.Rmd` — Updated `simulation.Rmd` to use shared archive palette and updated report layout
- `A` `analysis/style.R` — Added shared statistical-archive color palette and ggplot2 theme
- `A` `assets/cover/rumah-dan-kendaraan-1200.webp` — Added cover illustration `rumah-dan-kendaraan-1200.webp`
- `A` `assets/cover/rumah-dan-kendaraan-800.webp` — Added cover illustration `rumah-dan-kendaraan-800.webp`
- `A` `assets/fonts/OFL-SourceSerif4.txt` — Added Source Serif 4 font asset `OFL-SourceSerif4.txt`
- `A` `assets/fonts/source-serif-4-latin-600-normal.woff2` — Added Source Serif 4 font asset `source-serif-4-latin-600-normal.woff2`
- `M` `dashboard_html/index.html` — Redesigned bilingual dashboard with statistical-archive theme and shared palette
- `M` `dashboard_html/template.html` — Redesigned bilingual dashboard with statistical-archive theme and shared palette
- `M` `docs/CHANGELOG.id.md` — Logged dashboard and report redesign in Indonesian changelog
- `M` `index.html` — Redesigned landing page with cover illustration and archive typography
- `M` `output/json/columbus_results.json` — Regenerated `columbus_results.json` with unified archive styling
- `M` `output/png/01_choropleth_6_variabel.png` — Regenerated `01_choropleth_6_variabel.png` with unified archive styling
- `M` `output/png/02_histogram_6_variabel.png` — Regenerated `02_histogram_6_variabel.png` with unified archive styling
- `M` `output/png/03_graf_ketetanggaan.png` — Regenerated `03_graf_ketetanggaan.png` with unified archive styling
- `M` `output/png/04_kepadatan_ketetanggaan.png` — Regenerated `04_kepadatan_ketetanggaan.png` with unified archive styling
- `M` `output/png/05_matriks_bobot_heatmap.png` — Regenerated `05_matriks_bobot_heatmap.png` with unified archive styling
- `M` `output/png/06_global_z_semua_spesifikasi.png` — Regenerated `06_global_z_semua_spesifikasi.png` with unified archive styling
- `M` `output/png/07_kurva_sensitivitas_z.png` — Regenerated `07_kurva_sensitivitas_z.png` with unified archive styling
- `M` `output/png/08_kurva_sensitivitas_ukuran_efek.png` — Regenerated `08_kurva_sensitivitas_ukuran_efek.png` with unified archive styling
- `M` `output/png/09_agreement_heatmap.png` — Regenerated `09_agreement_heatmap.png` with unified archive styling
- `M` `output/png/10_scatter_z_moran_vs_geary.png` — Regenerated `10_scatter_z_moran_vs_geary.png` with unified archive styling
- `M` `output/png/11_jackknife_influence.png` — Regenerated `11_jackknife_influence.png` with unified archive styling
- `M` `output/png/12_perbandingan_sensitivitas_moran_geary.png` — Regenerated `12_perbandingan_sensitivitas_moran_geary.png` with unified archive styling
- `M` `output/png/13_lisa_cluster_map_acuan_fdr.png` — Regenerated `13_lisa_cluster_map_acuan_fdr.png` with unified archive styling
- `M` `output/png/14_lisa_cluster_map_acuan_pmentah.png` — Regenerated `14_lisa_cluster_map_acuan_pmentah.png` with unified archive styling
- `M` `output/png/15_lisa_significance_map_acuan.png` — Regenerated `15_lisa_significance_map_acuan.png` with unified archive styling
- `M` `output/png/16_lisa_stabilitas_vs_acuan.png` — Regenerated `16_lisa_stabilitas_vs_acuan.png` with unified archive styling
- `M` `output/png/17_lisa_kelas_per_wilayah_CRIME.png` — Regenerated `17_lisa_kelas_per_wilayah_CRIME.png` with unified archive styling
- `M` `output/png/18_getis_ord_gistar_queen.png` — Regenerated `18_getis_ord_gistar_queen.png` with unified archive styling
- `M` `output/png/19_local_geary_queen.png` — Regenerated `19_local_geary_queen.png` with unified archive styling
- `M` `output/png/20_moran_scatterplot_acuan.png` — Regenerated `20_moran_scatterplot_acuan.png` with unified archive styling
- `M` `output/rds/columbus_results.rds` — Regenerated `columbus_results.rds` with unified archive styling
- `M` `output/simulasi/S05_ukuran_uji.png` — Regenerated `S05_ukuran_uji.png` with unified archive styling
- `M` `output/simulasi/S07_daya_tingkat050.png` — Regenerated `S07_daya_tingkat050.png` with unified archive styling
- `M` `output/simulasi/S08_kurva_daya.png` — Regenerated `S08_kurva_daya.png` with unified archive styling
- `M` `report_assets/report.css` — Updated report asset `report.css` for archive theme
- `M` `report_assets/report.js` — Updated report asset `report.js` for archive theme
- `M` `report_assets/template.html` — Updated report asset `template.html` for archive theme
- `M` `reports/Columbus_Spatial_Analysis.html` — Re-knitted bilingual report with cover illustration and Source Serif 4 typography
- `M` `tests/check_site.py` — Updated automated checks in `check_site.py` for redesigned layout
- `M` `tests/test_html_dashboard.py` — Updated automated checks in `test_html_dashboard.py` for redesigned layout

</details>

---

## `4dd6488` (2026-11-21): Update bilingual README links and descriptions

Refined project summary descriptions and live repository/page links across both `README.md` and `README.id.md`.

### What changed

- **README links (`README.md`, `README.id.md`):** Updated live site links and descriptive summary lines in both languages.

### Changed files (2)

- `M` `README.id.md` — Updated links and summary lines in Indonesian README
- `M` `README.md` — Updated links and summary lines in English README

---

## `b41d14b` (2026-11-18): Initial upload of Columbus spatial weights sensitivity critique, report, simulation, and dashboard

Initial repository release delivering the full R Markdown spatial-weights sensitivity analysis on the 1980 Columbus dataset, 1.6-million-test robustness simulation, self-contained bilingual HTML report, 7-tab interactive dashboard, GitHub Pages workflow, and automated verification tests.

### What changed

- **Reproducible R analysis and simulation (`Columbus_Spatial_Analysis.Rmd`, `analysis/`, `renv.lock`, `data/geoda_sal/`):** Implemented global Moran's I/Geary's C, jackknife, rank transform, LISA/Gi*/Local Geary, and 5-pattern simulation across 32 weights matrices, writing CSV/PNG/JSON/RDS outputs.
- **Bilingual web report and dashboard (`index.html`, `report_assets/`, `reports/`, `dashboard_html/`, `assets/fonts/`):** Published the knitted HTML report and interactive dashboard with embedded JSON results.
- **Deployment, docs, and test suite (`.github/workflows/pages.yml`, `README*.md`, `docs/`, `tests/`, `requirements-test.txt`):** Configured GitHub Pages publishing and added R reproducibility/output validation plus Playwright browser checks.

<details>
<summary>Changed files (112)</summary>

- `A` `.github/workflows/pages.yml` — Initial GitHub Pages deployment workflow
- `A` `.gitignore` — Initial `.gitignore` rules for R and Python caches
- `A` `Columbus_Spatial_Analysis.Rmd` — Initial master R Markdown report knitting all analysis modules
- `A` `README.id.md` — Initial bilingual README documenting project scope and methods
- `A` `README.md` — Initial bilingual README documenting project scope and methods
- `A` `analysis/core.Rmd` — Initial analysis module `core.Rmd`
- `A` `analysis/report_helpers.R` — Initial analysis module `report_helpers.R`
- `A` `analysis/simulation.Rmd` — Initial analysis module `simulation.Rmd`
- `A` `assets/fonts/OFL-Inter.txt` — Initial bundled Inter font asset `OFL-Inter.txt`
- `A` `assets/fonts/inter-latin-400-normal.woff2` — Initial bundled Inter font asset `inter-latin-400-normal.woff2`
- `A` `assets/fonts/inter-latin-500-normal.woff2` — Initial bundled Inter font asset `inter-latin-500-normal.woff2`
- `A` `assets/fonts/inter-latin-600-normal.woff2` — Initial bundled Inter font asset `inter-latin-600-normal.woff2`
- `A` `assets/fonts/inter-latin-700-normal.woff2` — Initial bundled Inter font asset `inter-latin-700-normal.woff2`
- `A` `dashboard_html/index.html` — Initial interactive dashboard file `index.html`
- `A` `dashboard_html/template.html` — Initial interactive dashboard file `template.html`
- `A` `data/geoda_sal/README.md` — Initial GeoDa/SAL Columbus dataset file `README.md`
- `A` `data/geoda_sal/columbus.dbf` — Initial GeoDa/SAL Columbus dataset file `columbus.dbf`
- `A` `data/geoda_sal/columbus.gal` — Initial GeoDa/SAL Columbus dataset file `columbus.gal`
- `A` `data/geoda_sal/columbus.html` — Initial GeoDa/SAL Columbus dataset file `columbus.html`
- `A` `data/geoda_sal/columbus.shp` — Initial GeoDa/SAL Columbus dataset file `columbus.shp`
- `A` `data/geoda_sal/columbus.shx` — Initial GeoDa/SAL Columbus dataset file `columbus.shx`
- `A` `docs/CHANGELOG.id.md` — Initial Indonesian changelog
- `A` `docs/DEPLOYMENT.md` — Initial deployment and package guide
- `A` `index.html` — Initial project landing page linking report and dashboard
- `A` `output/csv/01_validasi_data.csv` — Initial exported analysis table `01_validasi_data.csv`
- `A` `output/csv/01b_kesetaraan_geoda_spdata.csv` — Initial exported analysis table `01b_kesetaraan_geoda_spdata.csv`
- `A` `output/csv/02_cek_skala_koordinat.csv` — Initial exported analysis table `02_cek_skala_koordinat.csv`
- `A` `output/csv/03_statistik_deskriptif.csv` — Initial exported analysis table `03_statistik_deskriptif.csv`
- `A` `output/csv/04_matriks_bobot_ringkasan.csv` — Initial exported analysis table `04_matriks_bobot_ringkasan.csv`
- `A` `output/csv/04b_validasi_kontiguitas.csv` — Initial exported analysis table `04b_validasi_kontiguitas.csv`
- `A` `output/csv/04c_moran_geary_kontiguitas_anselin.csv` — Initial exported analysis table `04c_moran_geary_kontiguitas_anselin.csv`
- `A` `output/csv/04d_uji_satuan_dan_centroid.csv` — Initial exported analysis table `04d_uji_satuan_dan_centroid.csv`
- `A` `output/csv/04e_knn_centroid_vs_titik_anselin.csv` — Initial exported analysis table `04e_knn_centroid_vs_titik_anselin.csv`
- `A` `output/csv/05_global_moran_geary_semua_spesifikasi.csv` — Initial exported analysis table `05_global_moran_geary_semua_spesifikasi.csv`
- `A` `output/csv/05b_audit_metodologi.csv` — Initial exported analysis table `05b_audit_metodologi.csv`
- `A` `output/csv/05c_audit_permutasi_independen.csv` — Initial exported analysis table `05c_audit_permutasi_independen.csv`
- `A` `output/csv/05d_risiko_specification_searching.csv` — Initial exported analysis table `05d_risiko_specification_searching.csv`
- `A` `output/csv/06_sensitivitas_numerik.csv` — Initial exported analysis table `06_sensitivitas_numerik.csv`
- `A` `output/csv/07_sensitivitas_inferensial.csv` — Initial exported analysis table `07_sensitivitas_inferensial.csv`
- `A` `output/csv/07b_sensitivitas_per_keluarga.csv` — Initial exported analysis table `07b_sensitivitas_per_keluarga.csv`
- `A` `output/csv/08b_kemiringan_respons_k_dan_jarak.csv` — Initial exported analysis table `08b_kemiringan_respons_k_dan_jarak.csv`
- `A` `output/csv/09_efek_standardisasi_pasangan.csv` — Initial exported analysis table `09_efek_standardisasi_pasangan.csv`
- `A` `output/csv/10_efek_standardisasi_ringkasan.csv` — Initial exported analysis table `10_efek_standardisasi_ringkasan.csv`
- `A` `output/csv/10b_efek_standardisasi_vs_keragaman_tetangga.csv` — Initial exported analysis table `10b_efek_standardisasi_vs_keragaman_tetangga.csv`
- `A` `output/csv/11_kesepakatan_moran_geary.csv` — Initial exported analysis table `11_kesepakatan_moran_geary.csv`
- `A` `output/csv/12_kesepakatan_ringkasan.csv` — Initial exported analysis table `12_kesepakatan_ringkasan.csv`
- `A` `output/csv/13_jackknife_detail.csv` — Initial exported analysis table `13_jackknife_detail.csv`
- `A` `output/csv/14_jackknife_ringkasan.csv` — Initial exported analysis table `14_jackknife_ringkasan.csv`
- `A` `output/csv/15_transformasi_peringkat_detail.csv` — Initial exported analysis table `15_transformasi_peringkat_detail.csv`
- `A` `output/csv/16_transformasi_peringkat_ringkasan.csv` — Initial exported analysis table `16_transformasi_peringkat_ringkasan.csv`
- `A` `output/csv/17_perbandingan_sensitivitas_moran_geary.csv` — Initial exported analysis table `17_perbandingan_sensitivitas_moran_geary.csv`
- `A` `output/csv/18_perbandingan_sensitivitas_hitungan.csv` — Initial exported analysis table `18_perbandingan_sensitivitas_hitungan.csv`
- `A` `output/csv/19_lisa_semua_spesifikasi.csv` — Initial exported analysis table `19_lisa_semua_spesifikasi.csv`
- `A` `output/csv/19b_audit_lisa.csv` — Initial exported analysis table `19b_audit_lisa.csv`
- `A` `output/csv/19c_audit_lisa_detail.csv` — Initial exported analysis table `19c_audit_lisa_detail.csv`
- `A` `output/csv/19d_crime_global_vs_fdr.csv` — Initial exported analysis table `19d_crime_global_vs_fdr.csv`
- `A` `output/csv/19e_crime_lisa_queenW_urut_p.csv` — Initial exported analysis table `19e_crime_lisa_queenW_urut_p.csv`
- `A` `output/csv/19f_lisa_permutasi_v1_vs_v2.csv` — Initial exported analysis table `19f_lisa_permutasi_v1_vs_v2.csv`
- `A` `output/csv/20_lisa_ringkasan_per_spesifikasi.csv` — Initial exported analysis table `20_lisa_ringkasan_per_spesifikasi.csv`
- `A` `output/csv/20b_sensitivitas_lokal.csv` — Initial exported analysis table `20b_sensitivitas_lokal.csv`
- `A` `output/csv/21_lisa_stabilitas_per_wilayah.csv` — Initial exported analysis table `21_lisa_stabilitas_per_wilayah.csv`
- `A` `output/csv/22_local_geary_dan_gistar_queen.csv` — Initial exported analysis table `22_local_geary_dan_gistar_queen.csv`
- `A` `output/csv/23_perbandingan_lisa_gistar_localgeary.csv` — Initial exported analysis table `23_perbandingan_lisa_gistar_localgeary.csv`
- `A` `output/csv/24_konsistensi_global_lokal.csv` — Initial exported analysis table `24_konsistensi_global_lokal.csv`
- `A` `output/csv/25_konsistensi_global_lokal_ringkasan.csv` — Initial exported analysis table `25_konsistensi_global_lokal_ringkasan.csv`
- `A` `output/csv/26_dekomposisi_kontribusi_outlier.csv` — Initial exported analysis table `26_dekomposisi_kontribusi_outlier.csv`
- `A` `output/json/columbus_results.json` — Initial dashboard JSON results payload
- `A` `output/png/01_choropleth_6_variabel.png` — Initial generated figure `01_choropleth_6_variabel.png`
- `A` `output/png/02_histogram_6_variabel.png` — Initial generated figure `02_histogram_6_variabel.png`
- `A` `output/png/03_graf_ketetanggaan.png` — Initial generated figure `03_graf_ketetanggaan.png`
- `A` `output/png/04_kepadatan_ketetanggaan.png` — Initial generated figure `04_kepadatan_ketetanggaan.png`
- `A` `output/png/05_matriks_bobot_heatmap.png` — Initial generated figure `05_matriks_bobot_heatmap.png`
- `A` `output/png/06_global_z_semua_spesifikasi.png` — Initial generated figure `06_global_z_semua_spesifikasi.png`
- `A` `output/png/07_kurva_sensitivitas_z.png` — Initial generated figure `07_kurva_sensitivitas_z.png`
- `A` `output/png/08_kurva_sensitivitas_ukuran_efek.png` — Initial generated figure `08_kurva_sensitivitas_ukuran_efek.png`
- `A` `output/png/09_agreement_heatmap.png` — Initial generated figure `09_agreement_heatmap.png`
- `A` `output/png/10_scatter_z_moran_vs_geary.png` — Initial generated figure `10_scatter_z_moran_vs_geary.png`
- `A` `output/png/11_jackknife_influence.png` — Initial generated figure `11_jackknife_influence.png`
- `A` `output/png/12_perbandingan_sensitivitas_moran_geary.png` — Initial generated figure `12_perbandingan_sensitivitas_moran_geary.png`
- `A` `output/png/13_lisa_cluster_map_acuan_fdr.png` — Initial generated figure `13_lisa_cluster_map_acuan_fdr.png`
- `A` `output/png/14_lisa_cluster_map_acuan_pmentah.png` — Initial generated figure `14_lisa_cluster_map_acuan_pmentah.png`
- `A` `output/png/15_lisa_significance_map_acuan.png` — Initial generated figure `15_lisa_significance_map_acuan.png`
- `A` `output/png/16_lisa_stabilitas_vs_acuan.png` — Initial generated figure `16_lisa_stabilitas_vs_acuan.png`
- `A` `output/png/17_lisa_kelas_per_wilayah_CRIME.png` — Initial generated figure `17_lisa_kelas_per_wilayah_CRIME.png`
- `A` `output/png/18_getis_ord_gistar_queen.png` — Initial generated figure `18_getis_ord_gistar_queen.png`
- `A` `output/png/19_local_geary_queen.png` — Initial generated figure `19_local_geary_queen.png`
- `A` `output/png/20_moran_scatterplot_acuan.png` — Initial generated figure `20_moran_scatterplot_acuan.png`
- `A` `output/rds/columbus_results.rds` — Initial saved R data object `columbus_results.rds`
- `A` `output/rds/simulasi_crime.rds` — Initial saved R data object `simulasi_crime.rds`
- `A` `output/rds/weights_listw.rds` — Initial saved R data object `weights_listw.rds`
- `A` `output/simulasi/S01_uji_komputasi.csv` — Initial simulation output `S01_uji_komputasi.csv`
- `A` `output/simulasi/S02_hasil_simulasi_lengkap.csv` — Initial simulation output `S02_hasil_simulasi_lengkap.csv`
- `A` `output/simulasi/S02a_kalibrasi_kekuatan.csv` — Initial simulation output `S02a_kalibrasi_kekuatan.csv`
- `A` `output/simulasi/S02b_grid_kalibrasi.csv` — Initial simulation output `S02b_grid_kalibrasi.csv`
- `A` `output/simulasi/S03_uji_komputasi_simulasi.csv` — Initial simulation output `S03_uji_komputasi_simulasi.csv`
- `A` `output/simulasi/S04_analitik_vs_permutasi.csv` — Initial simulation output `S04_analitik_vs_permutasi.csv`
- `A` `output/simulasi/S05_ukuran_uji.png` — Initial simulation output `S05_ukuran_uji.png`
- `A` `output/simulasi/S06_kriteria_per_matriks.csv` — Initial simulation output `S06_kriteria_per_matriks.csv`
- `A` `output/simulasi/S07_daya_tingkat050.png` — Initial simulation output `S07_daya_tingkat050.png`
- `A` `output/simulasi/S08_kurva_daya.png` — Initial simulation output `S08_kurva_daya.png`
- `A` `output/simulasi/S09_kepekaan_aturan.csv` — Initial simulation output `S09_kepekaan_aturan.csv`
- `A` `output/simulasi/simulasi_crime.json` — Initial simulation output `simulasi_crime.json`
- `A` `renv.lock` — Initial `renv` lockfile pinning R package versions
- `A` `report_assets/report.css` — Initial report asset `report.css`
- `A` `report_assets/report.js` — Initial report asset `report.js`
- `A` `report_assets/template.html` — Initial report asset `template.html`
- `A` `reports/Columbus_Spatial_Analysis.html` — Initial knitted self-contained HTML report
- `A` `requirements-test.txt` — Initial Python test dependencies for Playwright checks
- `A` `tests/check_reproducibility.R` — Initial automated test script `check_reproducibility.R`
- `A` `tests/check_site.py` — Initial automated test script `check_site.py`
- `A` `tests/test_html_dashboard.py` — Initial automated test script `test_html_dashboard.py`
- `A` `tests/validate_outputs.R` — Initial automated test script `validate_outputs.R`

</details>
