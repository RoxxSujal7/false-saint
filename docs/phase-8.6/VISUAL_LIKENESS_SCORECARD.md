# Phase 8.6 — Visual Likeness Scorecard

Formula preserved identically from Phases 8.3–8.5: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.6 Score** | P8.5 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `93.10%` | `0.00` | High *(`SSIM 60.80%`, mesh-capped)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | **Lineup** | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `94.25%` | **`+0.60`** | High *(`-1px` / `99.94%`)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High *(`-6px`)* |
| 6 | **Turn (`320vh`)** | 96 | 97 | 96 | 97 | 96 | 96 | 96 | **`96.35%`** | `95.65%` | **`+0.70`** | High *(24-glyph 3D extruded!)* |
| 7 | **Spread / `THE MARK`** | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `94.10%` | **`+1.20`** | High *(3-row grid `+17px`, 3D ring)* |
| 8 | Main Stage | 96 | 96 | 96 | 96 | 96 | 96 | 96 | **`96.00%`** | `96.00%` | `0.00` | High |
| 9 | Cinder Hall | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `95.20%` | `0.00` | High *(`-12px` / `99.65%`)* |
| 10 | **Tickets** | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `95.00%` | **`+0.60`** | High *(`-10px` / `99.18%`)* |
| 11 | **FAQ & Footer** | 95 | 96 | 96 | 95 | 95 | 94 | 95 | **`95.30%`** | `94.10%` | **`+1.20`** | High *(`z-index: 1`, 3D ring, tilt fix)* |

## Overall Website Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`94.81%`** *(up **`+0.39 pp`** from P8.5 `94.42%`, **`+1.15 pp`** from P8.4 `93.66%` — every gain backed by measured MAE/SSIM/ColorHist/height evidence!)*
- **Historical Phase 8 weighted score (separate, non-comparable):** `95.22%`
- **Responsive (`9/9` viewports):** `overflowX: false`; post-polish `768×1024` Footer & Turn verified.
