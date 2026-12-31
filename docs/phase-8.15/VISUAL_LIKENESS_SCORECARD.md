# Phase 8.15 — Visual Likeness Scorecard

Formula (exact, verified via Python with `0.00` error per row):
**`0.20 × Layout + 0.20 × Geometry + 0.15 × Lighting + 0.15 × Assets + 0.10 × Typography + 0.10 × Decoration + 0.10 × UI`**

| # | Section | P8.14 | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.15** | Δ | Confidence | Evidence / Remaining Limitation |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | Unchanged control |
| 2 | Hero | `93.60%` | 97 | 92 | 96 | 84 | 96 | 97 | 95 | **`93.60%`** | `0.00` | High | Proprietary mesh cap (`Assets: 84`) |
| 3 | Creed | `91.25%` | 97 | 88 | 95 | 76 | 98 | 94 | 94 | **`91.25%`** | `0.00` | High | Proprietary mesh cap (`Assets: 76`) |
| 4 | Lineup | `95.05%` | 97 | 95 | 95 | 90 | 98 | 95 | 96 | **`95.05%`** | `0.00` | High | `-6.89 px` offsetting diff; unchurned |
| 5 | Timetable | `96.70%` | 99 | 96 | 96 | 94 | 98 | 97 | 97 | **`96.70%`** | `0.00` | High | Preserved `gap: 4px`, `ttGridH = 635 == Live` |
| 6 | Turn (`320vh`) | `97.10%` | 97 | 98 | 97 | 97 | 96 | 97 | 97 | **`97.10%`** | `0.00` | High | Preserved obsidian-gloss (`tp=0.56` checked) |
| 7 | Spread / `THE MARK` | `95.65%` | 98 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.65%`** | `0.00` | High | Preserved `spreadGridW = 1,864 == Live` |
| 8 | Main Stage (`350vh`) | `96.80%` | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.80%`** | `0.00` | High | Preserved `3,661 px == Live`, `dwell = 2,615 px` |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | `-4.36 px` (`0.13%`), unchurned |
| 10 | Tickets | `95.95%` | 98 | 97 | 95 | 94 | 96 | 95 | 95 | **`95.95%`** | `0.00` | High | `+2.38 px` (`tixPasses 764` vs `763.66`) |
| 11 | **FAQ & Footer** | `95.85%` | **97** | 97 | 96 | 95 | 96 | 94 | 96 | **`96.05%`** | **`+0.20`** | Medium* | **`#foot overflow: hidden` fixed `-76 px` dead scroll & restored `"WHERE"` (`118.63 px == Live 118 px`, top-band `SSIM 5.83% → 33.64%`!); Live Cross remains quarantined** |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Phase 8.14 Baseline (Exact Formula):** `1049.50 / 11 =` **`95.41%`** (`95.409091%`)
- **Phase 8.15 Final (Exact Formula):** `1049.70 / 11 =` **`95.43%`** (`95.427273%`)
- **Net Phase 8.15 Gain:** **`+0.02 pp`** (`+0.018182 pp`)
- **Responsive Note:** Desktop mean applies solely to canonical `1916 × 1046`; tablet/mobile were verified independently for layout, overflow, and footer clipping (`9/9 PASS`).
