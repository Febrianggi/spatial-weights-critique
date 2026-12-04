# AI use statement

[Bahasa Indonesia](AI_USE.id.md)

Three AI tools were used in this project. All methodological decisions, interpretations, and the text of the manuscript are the authors' responsibility.

| Tool | Role |
|---|---|
| Codex (OpenAI) | Brainstorming aid during the research |
| Claude (Anthropic) | Carried out the writing of the code: analysis, simulation, report, and dashboard |
| Antigravity (Google) | Audited Claude's results, requested revisions, and gave recommendations to the team |

## How the output was verified

| Check | Where | Result |
|---|---|---|
| Moran's I and Geary's C recomputed with matrix algebra and compared with `spdep` on all 32 matrices | `output/csv/05b_audit_metodologi.csv` | Max difference 1.11e-16 (I) and 2.22e-16 (C) |
| Independent permutation test (different seed, no `spdep`) against Monte Carlo error | `output/csv/05c_audit_permutasi_independen.csv` | Differences within Monte Carlo error |
| Vectorised simulation code against `spdep`, label invariance, rewiring, diagonal, symmetrisation, scaling, analytic SD (tests U1 to U7) | `analysis/simulation.Rmd`, `output/simulasi/simulasi_crime.json` (`tests`) | All passed or behaved as the formulas predict |
| Analytic test against permutation test on 300 null replications for four matrices | `output/simulasi/S04_analitik_vs_permutasi.csv` | Sizes 0.033 to 0.080; the highest (0.080, Geary's C on k = 4 · W under both tests) comes from 24 rejections in 300, so the check is indicative |
| Completeness and consistency of tables, JSON, RDS, figures, and report | `Rscript tests/validate_outputs.R` | 108 checks pass |
| Two independent knits match byte for byte | `Rscript tests/check_reproducibility.R <run_a> <run_b>` | Run before each release |
| Dashboard values against the CSV files, both languages, keyboard, mobile | `python tests/test_html_dashboard.py . <dir>` | Run before each release |
| Every number in the manuscript and slides matched against the CSV and JSON outputs | Manual check | Done for the revised manuscript and slides |

## Log

Dated entries recorded in the project history:

| Date | Work | Tool |
|---|---|---|
| 21 November 2026 | CI fix for the dashboard: recommended-matrix click handler and row-animation test | Claude |
| 2 December 2026 | CRIME-only cleanup of the pipeline, outputs, report, dashboard, and documentation | Antigravity |
| 4 December 2026 | Cluster location table (`analysis/lisa_context.R`), data licence and AI statement in the READMEs, manuscript and slides checked against the outputs | Claude |
| 4 December 2026 | English technical terms in the Indonesian text (dashboard, report, README, change log), glossary, data dictionary, and reference panels in the dashboard, EN/ID document pairs, EN/ID slides with links to the repository | Claude |
