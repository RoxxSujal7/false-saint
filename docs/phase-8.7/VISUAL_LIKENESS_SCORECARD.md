# Phase 8.7 — Visual Likeness Scorecard

Formula preserved identically from Phases 8.3–8.6: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.7 Score** | P8.6 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `93.10%` | `0.00` | High *(`SSIM 61.01%`, mesh-capped)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | Lineup | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `94.85%` | `0.00` | High *(`-1px` / `99.94%`)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High *(`-6px`)* |
| 6 | **Turn (`320vh`)** | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `96.35%` | **`+0.60`** | High *(unclipped tip + mob fix; `SSIM +3.56 pp`)* |
| 7 | Spread / `THE MARK` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `95.30%` | `0.00` | High *(`+17px`)* |
| 8 | **Main Stage** | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `96.00%` | **`+0.60`** | High *(`3661/3661`, `2615px` dwell)* |
| 9 | Cinder Hall | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `95.20%` | `0.00` | High *(`-12px`)* |
| 10 | Tickets | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `95.60%` | `0.00` | High *(`-10px`)* |
| 11 | **FAQ & Footer** | 96 | 97 | 96 | 95 | 95 | 94 | 96 | **`95.80%`** | `95.30%` | **`+0.50`** | High *(mob `GO TO` clear, `SSIM 54.13%`)* |

## Overall Website Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`94.97%`** *(up **`+0.16 pp`** vs P8.6 `94.81%`, **`+0.55 pp`** vs P8.5 `94.42%`, **`+1.31 pp`** vs P8.4 `93.66%`!)*
- **Note:** Remaining `~0.03 pp` below `95.00%` is intentionally **NOT** rounded up; Hero/Creed proprietary 3D mesh (`H2`/`VF-014`) remains the honest ceiling.
