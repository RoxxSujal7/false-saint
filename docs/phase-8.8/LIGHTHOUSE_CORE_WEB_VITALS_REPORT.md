# Phase 8.8 — Lighthouse & Core Web Vitals Report

**Tool:** `lighthouse@12.6.1` (isolated temp env) driving Google Chrome `159.0.8154.113` (AMD Radeon D3D11) with `throttlingMethod: "provided"`.
*(Note: `provided` throttling reflects actual host hardware/network latency rather than simulated slow-4G CPU throttling; INP is `null` in synthetic single-load Lighthouse runs.)*

## 1. Baseline 4-Way Comparison (`lighthouse_summary.json`)
| Target | Form Factor | Perf | A11y | BP | SEO | FCP | LCP | SI | TBT | CLS | Total Bytes | Main Thread |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Local (`:4173`)** | Desktop | `70` | **`97`** | **`100`** | `92` | `0.6 s` | `0.6 s` | `0.7 s` | `3,840 ms` | **`0`** | `1,098,441 B` (`1.10 MB`) | `9,134 ms` |
| **Local (`:4173`)** | Mobile | `70` | **`97`** | **`100`** | `92` | `1.3 s` | `1.3 s` | `1.5 s` | `6,710 ms` | **`0`** | `1,131,345 B` (`1.13 MB`) | `14,402 ms` |
| **Live (`falsesaint.space`)** | Desktop | `67` | `95` | `100` | `100` | `2.1 s` | `2.1 s` | `1.9 s` | `300 ms` | **`0`** | `1,015,387 B` (`1.02 MB`) | `4,674 ms` |
| **Live (`falsesaint.space`)** | Mobile | `91` | `95` | `100` | `100` | `2.2 s` | `2.2 s` | `2.0 s` | `290 ms` | **`0`** | `1,015,485 B` (`1.02 MB`) | `6,029 ms` |

## 2. Post-Fix Local Desktop Re-Run (`lighthouse_after_desktop.json`)
| Target | Form Factor | Perf | A11y | BP | SEO | FCP | LCP | SI | TBT | CLS | Failed A11y Audits |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Local (`:4173`, post-fix)** | Desktop | `68` | **`97`** | **`100`** | `92` | `0.8 s` | `0.8 s` | `0.9 s` | `6,560 ms` | **`0`** | `color-contrast` **only** (`78` items; `label-content-name-mismatch` **RESOLVED**) |

## 3. Audit Notes
- **Accessibility (`97` Local vs `95` Live):** Both Local and Live fail `color-contrast` on intentional brand red (`#de122c` / `#000000`, `4.22:1`). Local's `label-content-name-mismatch` failure on `#snd` (pre-fix) and `10` `.artist-btn` nodes (extended axe run) are **both resolved**.
- **SEO (`92` Local vs `100` Live):** Local Vite SPA preview has no `public/robots.txt`, so `/robots.txt` returns `index.html` (`445` invalid lines in `robots-txt` audit). `meta-description` passes (`score: 1`) on both. Not added in Phase 8.8 to keep `public/` strictly scoped to the verified 33-file asset inventory; recommended as a deployment follow-up.
- **TBT Gap (`3,840–6,710 ms` Local vs `290–300 ms` Live):** Analyzed in `PERFORMANCE_OPTIMISATION_REPORT.md`. Notice Local beats Live substantially on **FCP**, **LCP**, and **Speed Index**, with **`CLS: 0`** on every run.
- **Raw reports saved:** `docs/phase-8.8/comparisons/lh_{local,live}_{desktop,mobile}.{json,html}` and `lh_local_desktop_after.{json,html}`.
