# Phase 8.4 — Visual Likeness Scorecard

Preserves exact Phase 8.3 7-parameter formula: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.4 Score** | P8.3 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.10%` | `+0.25` | High *(fresh pair)* |
| 2 | Hero | 96 | 92 | 95 | 84 | 95 | 95 | 95 | **`92.95%`** | `91.75%` | **`+1.20`** | High *(fresh 3-way)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh capped)* |
| 4 | Lineup | 94 | 93 | 95 | 90 | 96 | 95 | 96 | **`93.85%`** | `94.75%` | `-0.90` | High *(`-335px` height)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High |
| 6 | Turn (`320vh`) | 96 | 93 | 95 | 92 | 96 | 95 | 96 | **`94.55%`** | `95.55%` | `-1.00` | High *(`SC-46` ring)* |
| 7 | Spread / `THE MARK` | 95 | 94 | 93 | 92 | 94 | 95 | 95 | **`93.95%`** | `93.45%` | `+0.50` | High *(`.smk`+`--pp` fixed)* |
| 8 | Main Stage | 96 | 96 | 96 | 96 | 96 | 96 | 96 | **`96.00%`** | `95.65%` | `+0.35` | High *(`#stageTitle` fixed)* |
| 9 | Cinder Hall | 93 | 93 | 94 | 94 | 95 | 95 | 95 | **`93.90%`** | `95.60%` | `-1.70` | High *(`-1033px` height)* |
| 10 | Tickets | 96 | 95 | 95 | 94 | 95 | 95 | 94 | **`94.90%`** | `94.90%` | `0.00` | High |
| 11 | FAQ & Footer | 90 | 89 | 88 | 82 | 94 | 88 | 94 | **`88.90%`** | `93.40%` | **`-4.50`** | High *(`SC-45` Footer cross)* |

## Overall Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`93.66%`** *(re-calibrated honestly from fresh live full-page captures; `-0.53 pp` vs P8.3's `94.19%` strictly because P8.4 uncovered Footer `SC-45`, Hall `-1033px`, Lineup `-335px`, and Turn `SC-46` — even though Hero itself jumped **`+1.20 pp`** visually and **`-25.2%` MAE / `+10.27 pp` SSIM** quantitatively!)*
- **Historical Phase 8 weighted score (separate, non-comparable):** `95.22%`
- **Fresh Tablet Hero (`768×1024`) vs Live:** `PixSim 84.99%`, `SSIM 49.19%`, `ColorHist 83.50%` (Medium confidence — Hero captured directly; non-Hero tablet scroll sections unverified).
- **Fresh Mobile Hero (`390×844`) vs Live:** `PixSim 79.52%`, `SSIM 38.00%`, `ColorHist 78.47%` (Medium confidence — Hero captured directly; note Live itself overflows `+13px` horizontally on mobile while Local has `0px` overflow!).
